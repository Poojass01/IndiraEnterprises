import { Resend } from "resend";

export const runtime = "nodejs";

const resend = new Resend(process.env.RESEND_API_KEY);

type ContactPayload = {
  name?: unknown;
  email?: unknown;
  phone?: unknown;
  message?: unknown;
};

const recipientEmail = "indiraenterprisesdm@gmail.com";
const senderEmail = process.env.CONTACT_FROM_EMAIL || "onboarding@resend.dev";

function toSafeString(value: unknown) {
  return typeof value === "string" ? value.trim() : "";
}

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

export async function POST(request: Request) {
  if (!process.env.RESEND_API_KEY) {
    return Response.json(
      { error: "Resend API key is missing." },
      { status: 500 }
    );
  }

  let body: ContactPayload;

  try {
    body = (await request.json()) as ContactPayload;
  } catch {
    return Response.json(
      { error: "Invalid request body." },
      { status: 400 }
    );
  }

  const name = toSafeString(body.name);
  const email = toSafeString(body.email);
  const phone = toSafeString(body.phone);
  const message = toSafeString(body.message);

  if (!name || !email || !phone || !message) {
    return Response.json(
      { error: "All fields are required." },
      { status: 400 }
    );
  }

  const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  if (!isValidEmail) {
    return Response.json(
      { error: "Please enter a valid email address." },
      { status: 400 }
    );
  }

  try {
    const { error } = await resend.emails.send({
      from: `Indira Enterprises <${senderEmail}>`,
      to: [recipientEmail],
      replyTo: [email],
      subject: `New Lead from website - ${name}`,
      text: [
        "New Lead Enquiry",
        "",
        `Name: ${name}`,
        `Email: ${email}`,
        `Phone: ${phone}`,
        "",
        "Message:",
        message,
      ].join("\n"),
      html: `
        <h2>New Lead Enquiry</h2>
        <p><strong>Name:</strong> ${escapeHtml(name)}</p>
        <p><strong>Email:</strong> ${escapeHtml(email)}</p>
        <p><strong>Phone:</strong> ${escapeHtml(phone)}</p>
        <p><strong>Message:</strong></p>
        <p>${escapeHtml(message).replaceAll("\n", "<br />")}</p>
      `,
    });

    if (error) {
      console.error("Resend email send failed", error);

      return Response.json(
        { error: "Unable to send message right now." },
        { status: 502 }
      );
    }

    return Response.json({ success: true });
  } catch (error) {
    console.error("Contact form submission failed", error);

    return Response.json(
      { error: "Unable to send message right now." },
      { status: 500 }
    );
  }
}
