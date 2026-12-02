"use client";

import { useEffect, useState } from "react";

type Photo = { name: string; data: string };

async function shrinkPhoto(file: File, budget: number): Promise<Photo> {
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, 1600 / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.round(bitmap.width * scale));
  canvas.height = Math.max(1, Math.round(bitmap.height * scale));
  const context = canvas.getContext("2d");
  if (!context) throw new Error("Could not read that photo.");
  context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();
  let quality = 0.82;
  let blob: Blob | null = null;
  for (let attempt = 0; attempt < 7; attempt += 1) {
    blob = await new Promise((resolve) => canvas.toBlob(resolve, "image/jpeg", quality));
    if (blob && blob.size <= budget) break;
    quality -= 0.1;
  }
  if (!blob || blob.size > budget) throw new Error("A photo is still too large. Try a closer crop or fewer photos.");
  const dataUrl = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error("Could not read that photo."));
    reader.readAsDataURL(blob);
  });
  const data = dataUrl.split(",")[1] || "";
  const name = file.name.replace(/\.[^.]+$/, "") + ".jpg";
  return { name, data };
}

export function EstimateForm({ city = "", service = "", heading }: { city?: string; service?: string; heading: string }) {
  const [status, setStatus] = useState("");
  const [pending, setPending] = useState(false);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const body = new FormData(form);
    const name = String(body.get("name") || "").trim();
    const email = String(body.get("email") || "").trim();
    const message = String(body.get("message") || "").trim();
    if (!name || !email || !message) {
      setStatus("Name, email, and a short description are required.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus("Enter an email address we can reply to.");
      return;
    }
    setPending(true);
    setStatus("");
    try {
      const files = (body.getAll("photos") as File[]).filter((file) => file.size > 0).slice(0, 4);
      const budget = files.length >= 4 ? 700 * 1024 : 900 * 1024;
      const photos = [];
      for (const file of files) photos.push(await shrinkPhoto(file, budget));
      const response = await fetch("/api/lead/", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          phone: String(body.get("phone") || ""),
          city: String(body.get("city") || ""),
          service: String(body.get("service") || ""),
          message,
          page: String(body.get("page") || ""),
          company_website: String(body.get("company_website") || ""),
          photos,
        }),
      });
      const payload = (await response.json()) as { ok?: boolean; error?: string };
      if (!response.ok || !payload.ok) {
        setStatus(payload.error || "Check the form and try again.");
        setPending(false);
        return;
      }
      window.location.href = "/thank-you/";
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "Check the photos and try again.");
      setPending(false);
    }
  }

  return (
    <form id="estimate" className="estimate-form" action="/api/lead/" method="post" encType="multipart/form-data" onSubmit={onSubmit}>
      <h2>{heading}</h2>
      <p>Name, email, the town, and what needs work. Photos help. We reply by email.</p>
      <PageField />
      <label className="hp" htmlFor="company-website" aria-hidden="true">
        Company website
        <input id="company-website" name="company_website" type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      </label>
      <label>
        Name
        <input name="name" type="text" required autoComplete="name" />
      </label>
      <label>
        Email
        <input name="email" type="email" required autoComplete="email" />
      </label>
      <label>
        Phone, if you want it on the estimate
        <input name="phone" type="tel" autoComplete="tel" />
      </label>
      <label>
        Town
        <input name="city" type="text" defaultValue={city} />
      </label>
      <label>
        Service
        <input name="service" type="text" defaultValue={service} />
      </label>
      <label>
        What needs work
        <textarea name="message" required rows={6} />
      </label>
      <label>
        Photos, up to 4
        <input name="photos" type="file" accept="image/*" multiple />
      </label>
      <button type="submit" disabled={pending}>
        {pending ? "Sending…" : "Send for an estimate"}
      </button>
      {status ? <p role="status">{status}</p> : null}
    </form>
  );
}

function PageField() {
  const [page, setPage] = useState("");
  useEffect(() => setPage(window.location.pathname), []);
  return <input type="hidden" name="page" value={page} readOnly />;
}
