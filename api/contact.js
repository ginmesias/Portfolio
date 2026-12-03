/**
 * Vercel serverless function: POST /api/contact
 * Emails each contact-form submission to you through Resend (https://resend.com).
 *
 * Set these in Vercel → Project → Settings → Environment Variables:
 *   RESEND_API_KEY     your Resend API key (starts with "re_")
 *   CONTACT_TO_EMAIL   the inbox that should receive messages
 *   CONTACT_FROM_EMAIL optional. Defaults to "Portfolio <onboarding@resend.dev>".
 *                      After you verify your own domain in Resend, use e.g. "Portfolio <hello@yourdomain.com>".
 */

const escapeHtml = (v) =>
  String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

module.exports = async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ ok: false, error: "Use POST." });
  }

  let body = req.body;
  if (typeof body === "string") {
    try { body = JSON.parse(body); } catch { body = {}; }
  }
  body = body || {};

  const name = String(body.name || "").trim().slice(0, 120);
  const email = String(body.email || "").trim().slice(0, 200);
  const topic = String(body.topic || "").trim().slice(0, 80);
  const reason = String(body.reason || "").trim().slice(0, 2000);

  // Spam traps: hidden "company" field must be empty, and humans take more than 3 seconds.
  if (body.company || (Number(body.elapsed) > 0 && Number(body.elapsed) < 3000)) {
    return res.status(200).json({ ok: true });
  }

  if (name.length < 2 || !EMAIL_RE.test(email) || reason.length < 2) {
    return res.status(400).json({ ok: false, error: "Fill in your name, a valid email and your reason for reaching out." });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL || "Portfolio <onboarding@resend.dev>";
  if (!apiKey || !to) {
    console.error("Contact form: RESEND_API_KEY or CONTACT_TO_EMAIL is not set.");
    return res.status(500).json({ ok: false, error: "The contact form isn't set up yet. Please email directly instead." });
  }

  const subject = `New portfolio inquiry${topic ? ` · ${topic}` : ""} from ${name}`;
  const html = `
    <div style="font-family:Arial,sans-serif;font-size:15px;line-height:1.6;color:#111">
      <h2 style="margin:0 0 12px">New message from your portfolio</h2>
      <p><strong>Name:</strong> ${escapeHtml(name)}</p>
      <p><strong>Email:</strong> <a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a></p>
      ${topic ? `<p><strong>Topic:</strong> ${escapeHtml(topic)}</p>` : ""}
      <p><strong>Reason for reaching out:</strong></p>
      <p style="white-space:pre-wrap;background:#f6f3ef;padding:12px 14px;border-radius:8px">${escapeHtml(reason)}</p>
      <p style="color:#777;font-size:12px">Reply to this email to answer ${escapeHtml(name)} directly.</p>
    </div>`;
  const text = `New message from your portfolio\n\nName: ${name}\nEmail: ${email}\n${topic ? `Topic: ${topic}\n` : ""}\nReason for reaching out:\n${reason}\n`;

  try {
    const r = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from, to: [to], reply_to: email, subject, html, text })
    });
    if (!r.ok) {
      console.error("Resend error", r.status, await r.text());
      return res.status(502).json({ ok: false, error: "Your message didn't send. Try again in a minute." });
    }
    return res.status(200).json({ ok: true });
  } catch (err) {
    console.error("Contact form error", err);
    return res.status(502).json({ ok: false, error: "Your message didn't send. Try again in a minute." });
  }
};
