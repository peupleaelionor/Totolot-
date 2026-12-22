import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";
import { PageIntro, SiteShell } from "@/components/site/shell";

const intentions = ["jouer", "partenaire"] as const;
type Intention = (typeof intentions)[number];

type Demande = {
  id: string;
  intention: Intention;
  nom: string;
  email: string;
  structure: string;
  ville: string;
  message: string;
  createdAt: string;
};

const STORAGE_KEY = "totolot-demandes";

export const Route = createFileRoute("/contact")({
  validateSearch: (search: Record<string, unknown>) => {
    const raw = search.intention;
    const intention: Intention | undefined =
      raw === "jouer" || raw === "partenaire" ? raw : undefined;
    return { intention };
  },
  head: () => ({
    meta: [
      { title: "Contact — Totolot" },
      {
        name: "description",
        content:
          "Inscrivez-vous pour jouer à Bordeaux ou proposez votre commerce, votre marché ou votre ville comme partenaire Totolot.",
      },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const { intention: fromUrl } = Route.useSearch();
  const [intention, setIntention] = useState<Intention>(fromUrl ?? "jouer");
  const [nom, setNom] = useState("");
  const [email, setEmail] = useState("");
  const [structure, setStructure] = useState("");
  const [ville, setVille] = useState("Bordeaux");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [sent, setSent] = useState<Demande | null>(null);
  const [saved, setSaved] = useState<Demande[]>([]);

  useEffect(() => {
    if (fromUrl) setIntention(fromUrl);
  }, [fromUrl]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw) as Demande[];
      if (Array.isArray(parsed)) setSaved(parsed);
    } catch {
      setSaved([]);
    }
  }, []);

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    if (nom.trim().length < 2) {
      setError("Indiquez votre nom.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Cet e-mail ne semble pas complet.");
      return;
    }
    if (ville.trim().length < 2) {
      setError("Indiquez une ville.");
      return;
    }
    const demande: Demande = {
      id: crypto.randomUUID(),
      intention,
      nom: nom.trim(),
      email: email.trim(),
      structure: structure.trim(),
      ville: ville.trim(),
      message: message.trim(),
      createdAt: new Date().toISOString(),
    };
    const next = [demande, ...saved].slice(0, 12);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    setSaved(next);
    setSent(demande);
    setError("");
    setNom("");
    setEmail("");
    setStructure("");
    setMessage("");
  }

  return (
    <SiteShell>
      <PageIntro
        eyebrow="Contact"
        title={intention === "partenaire" ? "Parlons de votre lieu." : "On vous prévient quand ça ouvre."}
        lead="La chasse n’est pas encore en ville. Cette page garde votre demande sur cet appareil, et l’équipe la reprendra à la mise en ligne. Vous pouvez aussi écrire à bonjour@totolot.fr."
      />

      <div className="mx-auto grid w-full max-w-6xl gap-10 px-5 pb-20 md:grid-cols-12 md:px-8">
        <form
          onSubmit={onSubmit}
          className="rounded-xl border border-line bg-cream p-6 md:col-span-7 md:p-8"
          noValidate
        >
          <fieldset>
            <legend className="text-sm font-medium">Vous écrivez en tant que</legend>
            <div className="mt-3 grid grid-cols-2 gap-2">
              {(
                [
                  ["jouer", "Je veux jouer"],
                  ["partenaire", "Je suis partenaire"],
                ] as const
              ).map(([value, label]) => (
                <button
                  key={value}
                  type="button"
                  aria-pressed={intention === value}
                  onClick={() => setIntention(value)}
                  className={
                    "min-h-11 rounded-full border px-3 text-sm font-medium transition-colors duration-150 " +
                    (intention === value
                      ? "border-wine bg-wine text-cream"
                      : "border-line bg-paper text-ink hover:border-ink")
                  }
                >
                  {label}
                </button>
              ))}
            </div>
          </fieldset>

          <div className="mt-6 grid gap-4">
            <Field label="Nom" value={nom} onChange={setNom} autoComplete="name" />
            <Field label="E-mail" value={email} onChange={setEmail} type="email" autoComplete="email" />
            {intention === "partenaire" ? (
              <Field
                label="Commerce, marché ou collectivité"
                value={structure}
                onChange={setStructure}
                autoComplete="organization"
              />
            ) : null}
            <Field label="Ville" value={ville} onChange={setVille} autoComplete="address-level2" />
            <label className="block text-sm font-medium">
              Message
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                rows={5}
                className="mt-2 w-full rounded-xl border border-line bg-paper px-3 py-3 text-base text-ink outline-none focus:border-wine"
                placeholder={
                  intention === "partenaire"
                    ? "Votre rue, ce que vous pourriez offrir, le moment qui vous arrange."
                    : "Quartier, avec qui vous joueriez, le moment de la semaine."
                }
              />
            </label>
          </div>

          {error ? (
            <p className="mt-4 text-sm text-wine" role="alert">
              {error}
            </p>
          ) : null}

          <button
            type="submit"
            className="mt-6 inline-flex min-h-11 items-center justify-center rounded-full bg-wine px-5 text-sm font-medium text-cream transition-transform duration-150 ease-out hover:bg-wine-deep active:scale-[0.96]"
          >
            Envoyer la demande
          </button>

          {sent ? (
            <p className="mt-4 text-pretty text-sm text-muted" role="status">
              Merci {sent.nom}. Votre demande « {sent.intention === "jouer" ? "jouer" : "partenaire"} » est
              notée sur cet appareil. Écrivez à bonjour@totolot.fr si vous préférez une réponse directe.
            </p>
          ) : null}
        </form>

        <aside className="md:col-span-5">
          <div className="rounded-xl bg-sand p-6">
            <h2 className="font-display text-2xl">À Bordeaux, pour commencer</h2>
            <p className="mt-3 text-pretty text-muted">
              Commerçants des Chartrons, de Saint-Michel, des Capucins, des quais. Mairies et offices qui
              veulent un parcours sans installation lourde. Familles qui ont une heure le mercredi.
            </p>
            <p className="mt-4 text-sm">
              <a className="font-medium text-wine" href="mailto:bonjour@totolot.fr">
                bonjour@totolot.fr
              </a>
            </p>
          </div>

          {saved.length > 0 ? (
            <div className="mt-4 rounded-xl border border-line p-6">
              <h2 className="font-display text-2xl">Sur cet appareil</h2>
              <ul className="mt-4 space-y-3">
                {saved.map((item) => (
                  <li key={item.id} className="border-b border-line pb-3 text-sm last:border-0">
                    <p className="font-medium">
                      {item.nom} · {item.intention === "jouer" ? "joueur" : "partenaire"}
                    </p>
                    <p className="text-muted">
                      {item.ville}
                      {item.structure ? ` · ${item.structure}` : ""} · {item.email}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </aside>
      </div>
    </SiteShell>
  );
}

function Field({
  label,
  value,
  onChange,
  type = "text",
  autoComplete,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  type?: string;
  autoComplete?: string;
}) {
  return (
    <label className="block text-sm font-medium">
      {label}
      <input
        type={type}
        value={value}
        autoComplete={autoComplete}
        onChange={(e) => onChange(e.target.value)}
        className="mt-2 min-h-11 w-full rounded-xl border border-line bg-paper px-3 text-base text-ink outline-none focus:border-wine"
      />
    </label>
  );
}
