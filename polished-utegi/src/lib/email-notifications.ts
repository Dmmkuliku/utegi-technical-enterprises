interface EmailNotification {
  to: string;
  replyTo?: string;
  subject: string;
  text: string;
}

export async function sendEmailNotification(notification: EmailNotification) {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM_EMAIL;
  if (!apiKey || !from) {
    return { configured: false, sent: false };
  }

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [notification.to],
        ...(notification.replyTo ? { reply_to: notification.replyTo } : {}),
        subject: notification.subject,
        text: notification.text,
      }),
      signal: AbortSignal.timeout(10000),
    });

    if (!response.ok) {
      console.error("Email notification provider rejected a notification:", response.status);
      return { configured: true, sent: false };
    }
    return { configured: true, sent: true };
  } catch (error) {
    console.error("Email notification provider could not be reached:", error);
    return { configured: true, sent: false };
  }
}
