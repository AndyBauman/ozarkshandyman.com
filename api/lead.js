// Estimate request handler for ozarkshandyman.com.
// Receives the /contact/ form (JSON from site.js, or a plain form post when
// JavaScript is off), logs every lead, and emails it through Resend.
//
// Env vars (Vercel project settings):
//   RESEND_API_KEY   required to send email; without it leads are only logged
//   LEAD_TO_EMAIL    optional, defaults to balcodesign@gmail.com
//   LEAD_FROM_EMAIL  optional, defaults to onboarding@resend.dev (works only to
//                    the Resend account owner until a domain is verified)

const TO = process.env.LEAD_TO_EMAIL || "balcodesign@gmail.com";
const FROM = process.env.LEAD_FROM_EMAIL || "Ozarks Handyman <onboarding@resend.dev>";
const MAX_PHOTOS = 4;
const MAX_PHOTO_BYTES = 900 * 1024; // per photo, after base64 decode
const FIELDS = ["name", "email", "phone", "city", "service", "timeline", "message", "page"];

function clean(value, max = 2000) {
  if (value === undefined || value === null) return "";
  return String(Array.isArray(value) ? value[0] : value).trim().slice(0, max);
}

function esc(s) {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

async function readBody(req) {
  if (req.body && typeof req.body === "object") return req.body;
  const raw = typeof req.body === "string" ? req.body : await new Promise((resolve) => {
    let data = "";
    req.on("data", (chunk) => { data += chunk; });
    req.on("end", () => resolve(data));
  });
  const type = String(req.headers["content-type"] || "");
  if (type.includes("application/json")) {
    try { return JSON.parse(raw || "{}"); } catch { return {}; }
  }
  return Object.fromEntries(new URLSearchParams(raw));
}

function wantsJson(req) {
  return String(req.headers["content-type"] || "").includes("application/json")
    || String(req.headers.accept || "").includes("application/json");
}

function reply(req, res, status, payload) {
  if (wantsJson(req)) return res.status(status).json(payload);
  if (payload.ok) {
    res.statusCode = 303;
    res.setHeader("Location", "/thank-you/");
    return res.end();
  }
  res.statusCode = 303;
  res.setHeader("Location", "/contact/?error=1");
  return res.end();
}

function photosFrom(body) {
  const list = Array.isArray(body.photos) ? body.photos.slice(0, MAX_PHOTOS) : [];
  const out = [];
  list.forEach((p, i) => {
    if (!p || typeof p.data !== "string") return;
    const content = p.data.replace(/^data:[^;]+;base64,/, "");
    const bytes = Math.floor((content.length * 3) / 4);
    if (bytes > MAX_PHOTO_BYTES) return;
    const name = clean(p.name, 80).replace(/[^\w.\- ]/g, "") || `photo-${i + 1}.jpg`;
    out.push({ filename: name.toLowerCase().endsWith(".jpg") ? name : `${name}.jpg`, content });
  });
  return out;
}

module.exports = async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ ok: false, error: "Use POST." });
  }

  const body = await readBody(req);

  // Bots fill the hidden field; pretend success so they move on.
  if (clean(body.company_website)) return reply(req, res, 200, { ok: true });

  const lead = Object.fromEntries(FIELDS.map((f) => [f, clean(body[f], f === "message" ? 4000 : 200)]));
  const missing = ["name", "email", "message"].filter((f) => !lead[f]);
  if (missing.length) {
    return reply(req, res, 400, { ok: false, error: `Please fill in: ${missing.join(", ")}.` });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(lead.email)) {
    return reply(req, res, 400, { ok: false, error: "Please enter a valid email address." });
  }

  const photos = photosFrom(body);
  console.log("[lead]", JSON.stringify({ ...lead, photos: photos.length, at: new Date().toISOString() }));

  const key = process.env.RESEND_API_KEY;
  if (!key) {
    console.warn("[lead] RESEND_API_KEY is not set; lead was logged but not emailed.");
    return reply(req, res, 200, { ok: true });
  }

  const rows = [
    ["Name", lead.name],
    ["Email", lead.email],
    ["Phone", lead.phone || "—"],
    ["City / neighborhood", lead.city || "—"],
    ["Service", lead.service || "—"],
    ["Timeline", lead.timeline || "—"],
    ["Sent from", lead.page || "/contact/"],
    ["Photos attached", String(photos.length)],
  ];
  const html = `
    <h2 style="font-family:Georgia,serif;margin:0 0 12px">New estimate request: Ozarks Handyman</h2>
    <table cellpadding="6" style="border-collapse:collapse;font-family:Arial,sans-serif;font-size:14px">
      ${rows.map(([k, v]) => `<tr><td style="color:#5d646c;vertical-align:top"><b>${k}</b></td><td>${esc(v)}</td></tr>`).join("")}
    </table>
    <h3 style="font-family:Arial,sans-serif;margin:18px 0 6px">Repair list</h3>
    <p style="font-family:Arial,sans-serif;font-size:14px;white-space:pre-wrap">${esc(lead.message)}</p>
    <p style="font-family:Arial,sans-serif;font-size:12px;color:#888">Reply to this email to answer ${esc(lead.name)} directly.</p>`;
  const text = rows.map(([k, v]) => `${k}: ${v}`).join("\n") + `\n\nRepair list:\n${lead.message}`;

  try {
    const r = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: FROM,
        to: [TO],
        reply_to: lead.email,
        subject: `Estimate request: ${lead.service || "Handyman"}, ${lead.city || "Ozarks"} (${lead.name})`,
        html,
        text,
        attachments: photos.length ? photos : undefined,
      }),
    });
    if (!r.ok) {
      console.error("[lead] Resend error", r.status, await r.text());
    }
  } catch (err) {
    console.error("[lead] Resend request failed", err && err.message);
  }

  // The lead is already in the logs, so the visitor always gets a success page.
  return reply(req, res, 200, { ok: true });
};
