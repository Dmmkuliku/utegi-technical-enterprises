import { SERVICES } from "@/data/company";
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

const VALID_SERVICES = new Set([
  ...SERVICES.map((service) => service.slug),
  "general-inquiry",
]);
const UUID_PATTERN =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

export async function POST(request: Request) {
  let value: unknown;
  try {
    value = await request.json();
  } catch {
    return Response.json({ error: "Provide a valid form submission." }, { status: 400 });
  }

  if (!value || typeof value !== "object" || Array.isArray(value)) {
    return Response.json({ error: "Provide a valid form submission." }, { status: 400 });
  }

  const input = value as Record<string, unknown>;
  if (isHoneypotFilled(input.website)) {
    return Response.json({ error: "The submission could not be processed." }, { status: 400 });
  }

  const fullName = cleanText(input.fullName, 120);
  const company = cleanText(input.company, 180);
  const email = cleanText(input.email, 254).toLowerCase();
  const phone = cleanText(input.phone, 40);
  const service = cleanText(input.service, 80);
  const transportMode = cleanText(input.transportMode, 100);
  const route = cleanText(input.route, 300);
  const message = cleanText(input.message, 5000);
  const submissionToken = cleanText(input.submissionToken, 36);
  const formType = input.formType === "contact" ? "contact" : "quote";

  if (
    !fullName ||
    !isValidEmail(email) ||
    !isValidPhone(phone) ||
    !VALID_SERVICES.has(service) ||
    !message ||
    !UUID_PATTERN.test(submissionToken)
  ) {
    return Response.json(
      { error: "Check the required name, email, phone, service, and message fields." },
      { status: 400 }
    );
  }

  const access = getSubmissionClient();
  if ("response" in access) return access.response;

  const limit = await checkSubmissionRateLimit(request, access.client, access.key);
  if (limit.unavailable) {
    return Response.json(
      { error: "Submissions are temporarily unavailable. Please try again later." },
      { status: 503 }
    );
  }
  if (!limit.allowed) {
    return Response.json(
      { error: "Too many submissions. Please wait before trying again." },
      { status: 429 }
    );
  }

  const { error } = await access.client.from("site_inquiries").insert({
    form_type: formType,
    submission_token: submissionToken,
    full_name: fullName,
    company: company || null,
    email,
    phone,
    service,
    transport_mode: transportMode || null,
    route: route || null,
    message,
  });

  if (error) {
    if (error.code === "23505") {
      const { data: existing, error: lookupError } = await access.client
        .from("site_inquiries")
        .select("id")
        .eq("submission_token", submissionToken)
        .maybeSingle();
      if (!lookupError && existing) {
        return Response.json({ success: true, duplicate: true });
      }
    }
    console.error("Could not store a public inquiry:", error);
    return Response.json(
      { error: "Your inquiry could not be saved. Please try again or contact us directly." },
      { status: 500 }
    );
  }

  const notification = await sendEmailNotification({
    to: process.env.INQUIRY_NOTIFICATION_EMAIL || COMPANY_INFO.contact.email,
    replyTo: email,
    subject: `${formType === "quote" ? "Quote" : "Contact"} inquiry: ${fullName}`,
    text: [
      `Type: ${formType}`,
      `Name: ${fullName}`,
      `Company: ${company || "Not provided"}`,
      `Email: ${email}`,
      `Phone: ${phone}`,
      `Service: ${service}`,
      `Transport / scope: ${transportMode || "Not provided"}`,
      `Route: ${route || "Not provided"}`,
      "",
      message,
    ].join("\n"),
  });

  return Response.json(
    { success: true, emailNotificationSent: notification.sent },
    { status: 201 }
  );
}
