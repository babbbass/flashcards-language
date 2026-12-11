import "server-only";

type Email = { subject: string; text: string };

/**
 * Sends an email to the app's owner through Resend's HTTP API. Throws when it cannot, so
 * the caller can try again later.
 */
export const sendAlertEmail = async ({ subject, text }: Email) => {
  const apiKey = process.env.RESEND_API_KEY;
  const recipient = process.env.ALERT_EMAIL;
  if (!apiKey || !recipient) {
    throw new Error("Alert email not sent: set RESEND_API_KEY and ALERT_EMAIL");
  }
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      // Resend's shared sender: needs no domain, delivers to the Resend account's address
      from: "Flashcards <onboarding@resend.dev>",
      to: recipient,
      subject,
      text,
    }),
    signal: AbortSignal.timeout(10_000),
  });
  if (!response.ok) {
    throw new Error(`Resend answered ${response.status}: ${await response.text()}`);
  }
};
