import {
  checkSubmissionRateLimit,
  cleanText,
  getSubmissionClient,
  isHoneypotFilled,
  isValidEmail,
  isValidPhone,
} from "@/lib/public-submissions";
import { sendEmailNotification } from "@/lib/email-notifications";
import { COMPANY_INFO } from "@/data/company";

const UUID_PATTERN =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

function validResumeUrl(value: string) {
  if (!value) return null;
  try {
    const url = new URL(value);
    return url.protocol === "https:" ? url.toString() : null;
  } catch {
    return null;
  }
}

export async function POST(request: Request) {
  let value: unknown;
  try {
    value = await request.json();
  } catch {
    return Response.json({ error: "Provide a valid application." }, { status: 400 });
  }
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    return Response.json({ error: "Provide a valid application." }, { status: 400 });
  }

  const input = value as Record<string, unknown>;
  if (isHoneypotFilled(input.website)) {
    return Response.json({ error: "The application could not be processed." }, { status: 400 });
  }

  const jobId = cleanText(input.jobId, 50);
  const fullName = cleanText(input.fullName, 120);
  const email = cleanText(input.email, 254).toLowerCase();
  const phone = cleanText(input.phone, 40);
  const coverLetter = cleanText(input.coverLetter, 5000);
  const resumeInput = cleanText(input.resumeUrl, 2048);
  const submissionToken = cleanText(input.submissionToken, 36);
  const resumeUrl = validResumeUrl(resumeInput);

  if (
    (jobId && !UUID_PATTERN.test(jobId)) ||
    !fullName ||
    !isValidEmail(email) ||
    !isValidPhone(phone) ||
    !coverLetter ||
    !UUID_PATTERN.test(submissionToken) ||
    (resumeInput && !resumeUrl)
  ) {
    return Response.json(
      { error: "Check the required name, email, phone, cover letter, and resume URL fields." },
      { status: 400 }
    );
  }

  const access = getSubmissionClient();
  if ("response" in access) return access.response;

  let positionTitle = "Speculative application";
  if (jobId) {
    const { data: job, error: jobError } = await access.client
      .from("career_jobs")
      .select("id,title,status,application_deadline")
      .eq("id", jobId)
      .maybeSingle();

    if (jobError) {
      console.error("Could not verify the selected job opening:", jobError);
      return Response.json(
        { error: "Applications are temporarily unavailable. Please try again later." },
        { status: 503 }
      );
    }

    if (
      !job ||
      job.status !== "Open" ||
      (job.application_deadline &&
        job.application_deadline < new Date().toISOString().slice(0, 10))
    ) {
      return Response.json(
        { error: "This position is no longer accepting applications." },
        { status: 400 }
      );
    }
    positionTitle = job.title;
  }

  const limit = await checkSubmissionRateLimit(request, access.client, access.key);
  if (limit.unavailable) {
    return Response.json(
      { error: "Applications are temporarily unavailable. Please try again later." },
      { status: 503 }
    );
  }
  if (!limit.allowed) {
    return Response.json(
      { error: "Too many submissions. Please wait before trying again." },
      { status: 429 }
    );
  }

  const { error } = await access.client.from("job_applications").insert({
    submission_token: submissionToken,
    job_id: jobId || null,
    position_title: positionTitle,
    full_name: fullName,
    email,
    phone,
    resume_url: resumeUrl,
    cover_letter: coverLetter,
  });

  if (error) {
    if (error.code === "23505") {
      const { data: existing, error: lookupError } = await access.client
        .from("job_applications")
        .select("id")
        .eq("submission_token", submissionToken)
        .maybeSingle();
      if (!lookupError && existing) {
        return Response.json({ success: true, duplicate: true });
      }
    }
    console.error("Could not store a career application:", error);
    return Response.json(
      { error: "Your application could not be saved. Please try again or email HR directly." },
      { status: 500 }
    );
  }

  const notification = await sendEmailNotification({
    to: process.env.CAREERS_NOTIFICATION_EMAIL || COMPANY_INFO.contact.hrEmail,
    replyTo: email,
    subject: `Career application: ${positionTitle}`,
    text: [
      `Position: ${positionTitle}`,
      `Name: ${fullName}`,
      `Email: ${email}`,
      `Phone: ${phone}`,
      `Resume: ${resumeUrl || "Not provided"}`,
      "",
      coverLetter,
    ].join("\n"),
  });

  return Response.json(
    { success: true, emailNotificationSent: notification.sent },
    { status: 201 }
  );
}
