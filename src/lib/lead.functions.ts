import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const INBOX = "flotech.space@gmail.com";

const leadSchema = z.object({
  intention: z.enum(["jouer", "partenaire", "rdv"]),
  name: z.string().trim().min(2).max(80),
  email: z.string().trim().email().max(120),
  city: z.string().trim().min(2).max(80),
  message: z.string().trim().max(2000),
  locale: z.enum(["fr", "en"]),
  company: z.string().max(0),
});

export const sendLead = createServerFn({ method: "POST" })
  .validator((input: unknown) => leadSchema.parse(input))
  .handler(async ({ data }) => {
    const note =
      data.locale === "en"
        ? "Totolot received your message. We will reply soon. Your city is the treasure."
        : "Totolot a bien reçu votre message. Nous vous répondons vite. Ta ville est un trésor.";
    const response = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(INBOX)}`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        name: data.name,
        email: data.email,
        _replyto: data.email,
        _subject: `Totolot — ${data.intention} — ${data.city}`,
        message: data.message || "—",
        intention: data.intention,
        city: data.city,
        _template: "table",
        _captcha: "false",
        _autoresponse: note,
      }),
    });
    if (!response.ok) return { ok: false as const };
    const payload = (await response.json()) as { success?: boolean | string };
    const ok = payload.success === true || payload.success === "true";
    return { ok };
  });
