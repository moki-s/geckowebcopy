export const prerender = false;

import type { APIRoute } from "astro";
import { siteConfig } from "../../data/site-config";

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

export const POST: APIRoute = async ({ request }) => {
  const data = await request.formData();

  // Honeypot check
  if (data.get("_honey")) {
    return new Response(JSON.stringify({ success: false }), { status: 400 });
  }

  const name = data.get("name")?.toString();
  const email = data.get("email")?.toString();
  const phone = data.get("phone")?.toString() ?? "";
  const service = data.get("service")?.toString() ?? "";
  const message = data.get("message")?.toString();

  if (!name || !email || !message) {
    return new Response(JSON.stringify({ error: "Missing required fields" }), {
      status: 400,
      headers: { "Content-Type": "application/json" },
    });
  }

  // Basic email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return new Response(JSON.stringify({ error: "Invalid email address" }), {
      status: 400,
      headers: { "Content-Type": "application/json" },
    });
  }

  try {
    const { Resend } = await import("resend");
    const resend = new Resend(import.meta.env.RESEND_API_KEY);

    const safeName = escapeHtml(name);
    const safeEmail = escapeHtml(email);
    const safePhone = escapeHtml(phone);
    const safeService = escapeHtml(service);
    const safeMessage = escapeHtml(message).replace(/\n/g, "<br>");

    const { error } = await resend.emails.send({
      from: "Website Contact Form <noreply@geckoprogrammes.co.uk>",
      to: [siteConfig.email],
      subject: `New enquiry from ${safeName}${safeService ? ` - ${safeService}` : ""}`,
      html: `
        <h2>New Contact Form Submission</h2>
        <p><strong>Name:</strong> ${safeName}</p>
        <p><strong>Email:</strong> ${safeEmail}</p>
        <p><strong>Phone:</strong> ${safePhone || "Not provided"}</p>
        <p><strong>Service:</strong> ${safeService || "Not specified"}</p>
        <p><strong>Message:</strong></p>
        <p>${safeMessage}</p>
      `,
    });

    if (error) {
      return new Response(JSON.stringify({ error: "Failed to send message" }), {
        status: 500,
        headers: { "Content-Type": "application/json" },
      });
    }

    return new Response(JSON.stringify({ success: true }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch {
    return new Response(JSON.stringify({ error: "Internal server error" }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
};
