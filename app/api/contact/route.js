import { CONTACT_EMAIL } from "@/lib/site";

// Dynamic API route for the contact form.
// Sends via Resend's free tier when RESEND_API_KEY is configured (see .env.example);
// otherwise returns 503 so the client can fall back to a mailto link.
export async function POST(request) {
  let data;
  try {
    data = await request.json();
  } catch {
    return Response.json({ ok: false, code: "bad_request" }, { status: 400 });
  }

  // Honeypot: silently accept bot submissions without sending anything.
  if (data.company) {
    return Response.json({ ok: true });
  }

  const name = String(data.name ?? "").trim();
  const email = String(data.email ?? "").trim();
  const type = String(data.type ?? "General enquiry").trim();
  const message = String(data.message ?? "").trim();

  const emailLooksValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  if (!name || !emailLooksValid || message.length < 10 || message.length > 5000) {
    return Response.json({ ok: false, code: "validation" }, { status: 422 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return Response.json({ ok: false, code: "email_not_configured" }, { status: 503 });
  }

  const to = process.env.CONTACT_TO_EMAIL || CONTACT_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL || "Sigma Analytics <onboarding@resend.dev>";

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to: [to],
      reply_to: email,
      subject: `New project enquiry — ${type}`,
      text: `Name: ${name}\nEmail: ${email}\nProject type: ${type}\n\n${message}`,
    }),
  }).catch(() => null);

  if (!res || !res.ok) {
    return Response.json({ ok: false, code: "send_failed" }, { status: 502 });
  }

  return Response.json({ ok: true });
}
