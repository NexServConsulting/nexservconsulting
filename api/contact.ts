// Vercel Serverless Function: POST /api/contact
// Sends contact-form submissions by email through the Resend HTTP API.
//
// Required environment variables (Vercel > Project > Settings > Environment Variables):
//   RESEND_API_KEY  API key from resend.com
//   CONTACT_TO      inbox that receives enquiries, e.g. info@nexservconsulting.com
//   CONTACT_FROM    sender on a domain verified in Resend, e.g. "NexServ Website <web@nexservconsulting.com>"

// Minimal request/response shapes for Vercel's Node runtime, so no extra dependency is needed.
type Req = { method?: string; body?: unknown };
type Res = {
  status: (code: number) => Res;
  json: (body: unknown) => void;
  setHeader: (name: string, value: string) => void;
};

const MAX = { name: 120, email: 200, company: 160, phone: 40, message: 5000, source: 120 };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const clean = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");
// Strip CR/LF so user input can never inject extra email headers via the subject line.
const oneLine = (v: string) => v.replace(/[\r\n]+/g, " ");

export default async function handler(req: Req, res: Res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ ok: false, error: "Method not allowed" });
  }

  let body: Record<string, unknown> = {};
  if (typeof req.body === "string") {
    try {
      body = JSON.parse(req.body);
    } catch {
      return res.status(400).json({ ok: false, error: "Invalid request." });
    }
  } else if (req.body && typeof req.body === "object") {
    body = req.body as Record<string, unknown>;
  }

  // Honeypot: a hidden field people never fill in. Report success so bots learn nothing.
  if (clean(body.website, 200)) return res.status(200).json({ ok: true });

  const name = oneLine(clean(body.name, MAX.name));
  const email = clean(body.email, MAX.email);
  const company = oneLine(clean(body.company, MAX.company));
  const phone = oneLine(clean(body.phone, MAX.phone));
  const message = clean(body.message, MAX.message);
  const source = oneLine(clean(body.source, MAX.source));

  if (!name || !EMAIL_RE.test(email) || message.length < 10) {
    return res
      .status(400)
      .json({ ok: false, error: "Please add your name, a valid email address and a short message (10+ characters)." });
  }

  const { RESEND_API_KEY, CONTACT_TO, CONTACT_FROM } = process.env;
  if (!RESEND_API_KEY || !CONTACT_TO || !CONTACT_FROM) {
    console.error("contact: RESEND_API_KEY, CONTACT_TO or CONTACT_FROM is not set");
    return res
      .status(500)
      .json({ ok: false, error: "The form is not set up yet. Please email info@nexservconsulting.com." });
  }

  const text = [
    `Name: ${name}`,
    `Email: ${email}`,
    `Company: ${company || "-"}`,
    `Phone: ${phone || "-"}`,
    `Page: ${source || "-"}`,
    "",
    message,
  ].join("\n");

  try {
    const r = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: CONTACT_FROM,
        to: [CONTACT_TO],
        reply_to: email,
        subject: `Website enquiry: ${name}${company ? ` (${company})` : ""}`,
        text,
      }),
    });
    if (!r.ok) {
      console.error("contact: Resend returned", r.status, await r.text());
      return res
        .status(502)
        .json({ ok: false, error: "We couldn't send your message right now. Please email info@nexservconsulting.com." });
    }
  } catch (err) {
    console.error("contact: request to Resend failed", err);
    return res
      .status(502)
      .json({ ok: false, error: "We couldn't send your message right now. Please email info@nexservconsulting.com." });
  }

  return res.status(200).json({ ok: true });
}
