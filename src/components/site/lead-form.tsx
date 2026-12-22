import { useState, type FormEvent } from "react";
import { sendLead } from "@/lib/lead.functions";
import { useI18n } from "@/lib/i18n/locale";
import { cta } from "./shell";

type Intention = "jouer" | "partenaire" | "rdv";

export function LeadForm({ intention }: { intention: Intention }) {
  const { t, locale } = useI18n();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [city, setCity] = useState("Bordeaux");
  const [message, setMessage] = useState("");
  const [company, setCompany] = useState("");
  const [status, setStatus] = useState<"idle" | "wait" | "ok" | "fail">("idle");
  const [error, setError] = useState("");

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    if (name.trim().length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || city.trim().length < 2) {
      setError(locale === "fr" ? "Vérifiez le nom, l’e-mail et la ville." : "Check the name, email and city.");
      return;
    }
    setError("");
    setStatus("wait");
    try {
      const result = await sendLead({ data: { intention, name, email, city, message, locale, company } });
      setStatus(result.ok ? "ok" : "fail");
    } catch {
      setStatus("fail");
    }
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-4 rounded-xl border border-night bg-white p-5" noValidate>
      <label className="text-sm font-medium">
        {t.form.name}
        <input className="mt-1 min-h-11 w-full rounded-xl border border-night bg-white px-3 text-night focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue" value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" required />
      </label>
      <label className="text-sm font-medium">
        {t.form.email}
        <input className="mt-1 min-h-11 w-full rounded-xl border border-night bg-white px-3 text-night focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue" type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" required />
      </label>
      <label className="text-sm font-medium">
        {t.form.city}
        <input className="mt-1 min-h-11 w-full rounded-xl border border-night bg-white px-3 text-night focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue" value={city} onChange={(e) => setCity(e.target.value)} autoComplete="address-level2" required />
      </label>
      <label className="text-sm font-medium">
        {t.form.message}
        <textarea className="mt-1 w-full rounded-xl border border-night bg-white px-3 py-3 text-night focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue" rows={4} value={message} onChange={(e) => setMessage(e.target.value)} />
      </label>
      <label className="absolute -left-[9999px]" aria-hidden>
        Company
        <input tabIndex={-1} autoComplete="off" value={company} onChange={(e) => setCompany(e.target.value)} />
      </label>
      {error ? <p className="text-sm text-red" role="alert">{error}</p> : null}
      <button type="submit" className={cta("red")} disabled={status === "wait"}>
        {status === "wait" ? t.form.waiting : t.form.send}
      </button>
      {status === "ok" ? <p role="status">{t.form.sent}</p> : null}
      {status === "fail" ? <p role="alert" className="text-red">{t.form.fail}</p> : null}
    </form>
  );
}
