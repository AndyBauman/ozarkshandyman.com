import { site } from "@/lib/site";

export const runtime = "nodejs";

type Lead = {
  name: string;
  email: string;
  phone: string;
  city: string;
  service: string;
  message: string;
  page: string;
  companyWebsite: string;
  photos: { filename: string; content: string }[];
};

function clean(value: unknown): string {
  return String(value ?? "").trim();
}

function validEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

async function readLead(request: Request): Promise<{ lead: Lead; json: boolean }> {
  const contentType = request.headers.get("content-type") || "";
  const json = contentType.includes("application/json");
  if (json) {
    const body = (await request.json()) as Record<string, unknown>;
    const photos = Array.isArray(body.photos) ? body.photos : [];
    return {
      json,
      lead: {
        name: clean(body.name),
        email: clean(body.email),
        phone: clean(body.phone),
        city: clean(body.city),
        service: clean(body.service),
        message: clean(body.message),
        page: clean(body.page),
        companyWebsite: clean(body.company_website),
        photos: photos
          .slice(0, 4)
          .map((photo) => {
            const item = photo as { name?: string; data?: string };
            return { filename: clean(item.name) || "photo.jpg", content: clean(item.data) };
          })
          .filter((photo) => photo.content),
      },
    };
  }
  const form = await request.formData();
  const files = form.getAll("photos").filter((item): item is File => item instanceof File && item.size > 0).slice(0, 4);
  const photos = [];
  for (const file of files) {
    const bytes = Buffer.from(await file.arrayBuffer());
    photos.push({ filename: file.name || "photo.jpg", content: bytes.toString("base64") });
  }
  return {
    json,
    lead: {
      name: clean(form.get("name")),
      email: clean(form.get("email")),
      phone: clean(form.get("phone")),
      city: clean(form.get("city")),
      service: clean(form.get("service")),
      message: clean(form.get("message")),
      page: clean(form.get("page")),
      companyWebsite: clean(form.get("company_website")),
      photos,
    },
  };
}

function finish(json: boolean, status: number, error?: string) {
  if (!json && status >= 200 && status < 300) {
    return new Response(null, { status: 303, headers: { location: "/thank-you/" } });
  }
  return Response.json(status >= 200 && status < 300 ? { ok: true } : { ok: false, error: error || "Check the form and try again." }, { status });
}

export async function POST(request: Request) {
  let json = true;
  try {
    const parsed = await readLead(request);
    json = parsed.json;
    const lead = parsed.lead;
    console.log("[lead]", {
      name: lead.name,
      email: lead.email,
      phone: lead.phone,
      city: lead.city,
      service: lead.service,
      page: lead.page,
      message: lead.message,
      photos: lead.photos.length,
      honeypot: Boolean(lead.companyWebsite),
    });
    if (lead.companyWebsite) return finish(json, 200);
    if (!lead.name || !lead.email || !lead.message) return finish(json, 400, "Name, email, and a description are required.");
    if (!validEmail(lead.email)) return finish(json, 400, "Enter an email address we can reply to.");
    const key = process.env.RESEND_API_KEY;
    if (!key) return finish(json, 200);
    const text = [
      `Name: ${lead.name}`,
      `Email: ${lead.email}`,
      `Phone: ${lead.phone || "(none)"}`,
      `Town: ${lead.city || "(none)"}`,
      `Service: ${lead.service || "(none)"}`,
      `Page: ${lead.page || "(none)"}`,
      "",
      lead.message,
    ].join("\n");
    try {
      const response = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          authorization: `Bearer ${key}`,
          "content-type": "application/json",
        },
        body: JSON.stringify({
          from: process.env.LEAD_FROM_EMAIL || "Ozarks Handyman <onboarding@resend.dev>",
          to: [process.env.LEAD_TO_EMAIL || site.leadToEmail],
          reply_to: lead.email,
          subject: `Estimate request from ${lead.name}`,
          text,
          attachments: lead.photos.map((photo) => ({ filename: photo.filename, content: photo.content })),
        }),
      });
      if (!response.ok) {
        console.log("[lead] resend failed", response.status);
      }
    } catch (error) {
      console.log("[lead] resend failed", error instanceof Error ? error.message : "error");
    }
    return finish(json, 200);
  } catch (error) {
    console.log("[lead] unreadable", error instanceof Error ? error.message : "error");
    return finish(json, 400, "The form could not be read. Try again without the photos.");
  }
}
