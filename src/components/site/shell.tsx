import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";
import { cn } from "@/lib/cn";

export const nav = [
  { to: "/comment-ca-marche", label: "Comment ça marche" },
  { to: "/joueurs", label: "Joueurs" },
  { to: "/partenaires", label: "Partenaires" },
  { to: "/a-propos", label: "Vision" },
] as const;

const tap =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 text-sm font-medium transition-transform duration-150 ease-out active:scale-[0.96] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-wine";

export function cta(tone: "wine" | "ghost" | "light" | "navy" = "wine") {
  return cn(
    tap,
    tone === "wine" && "bg-wine text-cream hover:bg-wine-deep",
    tone === "navy" && "bg-navy text-cream hover:bg-ink",
    tone === "ghost" && "border border-line bg-cream text-ink hover:border-ink",
    tone === "light" && "border border-cream bg-transparent text-cream hover:bg-cream hover:text-ink",
  );
}

export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-paper text-ink">
      <a
        href="#contenu"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-cream focus:px-4 focus:py-2"
      >
        Aller au contenu
      </a>
      <Header />
      <main id="contenu">{children}</main>
      <Footer />
    </div>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper/95 backdrop-blur-md">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-5 py-3 md:px-8">
        <Link to="/" className="flex items-center gap-2.5 rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-wine">
          <span className="grid size-9 place-items-center rounded-full bg-wine font-display text-lg text-cream" aria-hidden>
            T
          </span>
          <span className="font-display text-xl tracking-tight">Totolot</span>
        </Link>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Principal">
          {nav.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="text-sm text-muted transition-colors duration-150 hover:text-ink"
              activeProps={{ className: "text-wine" }}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:block">
          <Link to="/contact" search={{ intention: "partenaire" }} className={cta("wine")}>
            Devenir partenaire
          </Link>
        </div>

        <button
          type="button"
          className="grid size-11 place-items-center rounded-full border border-line bg-cream md:hidden"
          aria-expanded={open}
          aria-controls="menu-mobile"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="sr-only">{open ? "Fermer le menu" : "Ouvrir le menu"}</span>
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      <div
        id="menu-mobile"
        className={cn(
          "grid transition-[grid-template-rows] duration-200 ease-out md:hidden",
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
        )}
      >
        <div className="overflow-hidden" inert={open ? undefined : true}>
          <nav className="flex flex-col gap-1 border-t border-line px-5 py-4" aria-label="Mobile">
            {nav.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="flex min-h-11 items-center rounded-xl px-3 text-base text-ink hover:bg-sand"
                activeProps={{ className: "bg-sand text-wine" }}
              >
                {item.label}
              </Link>
            ))}
            <Link to="/contact" search={{ intention: "jouer" }} className={cn(cta("ghost"), "mt-2")}>
              Je veux jouer
            </Link>
            <Link to="/contact" search={{ intention: "partenaire" }} className={cn(cta("wine"), "mt-2")}>
              Devenir partenaire
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="border-t border-line bg-navy text-cream">
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-5 py-14 md:grid-cols-12 md:px-8">
        <div className="md:col-span-5">
          <p className="font-display text-3xl">Totolot</p>
          <p className="mt-3 max-w-sm text-pretty text-cream/80">
            Une vraie chasse au trésor dans ta ville, avec des lots réels. D’abord Bordeaux, puis les
            communes qui veulent suivre.
          </p>
        </div>
        <div className="md:col-span-3">
          <p className="text-sm font-medium tracking-wide text-gold-soft">Explorer</p>
          <ul className="mt-3 space-y-2">
            {nav.map((item) => (
              <li key={item.to}>
                <Link to={item.to} className="text-sm text-cream/80 hover:text-cream">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="md:col-span-4">
          <p className="text-sm font-medium tracking-wide text-gold-soft">Écrire</p>
          <ul className="mt-3 space-y-2 text-sm text-cream/80">
            <li>
              <a className="hover:text-cream" href="mailto:bonjour@totolot.fr">
                bonjour@totolot.fr
              </a>
            </li>
            <li>Bordeaux — lancement local</li>
            <li>
              <Link to="/contact" search={{ intention: "jouer" }} className="hover:text-cream">
                Liste des joueurs
              </Link>
            </li>
            <li>
              <Link to="/contact" search={{ intention: "partenaire" }} className="hover:text-cream">
                Devenir partenaire
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-cream/15">
        <p className="mx-auto w-full max-w-6xl px-5 py-4 text-xs text-cream/60 md:px-8">
          Projet en préparation. Les photos illustrent l’expérience visée dans les rues, marchés et
          commerces de Bordeaux. Aucun lot n’est encore distribué.
        </p>
      </div>
    </footer>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="text-sm font-medium tracking-wide text-wine">{children}</p>
  );
}

export function PageIntro({
  eyebrow,
  title,
  lead,
}: {
  eyebrow: string;
  title: ReactNode;
  lead: string;
}) {
  return (
    <header className="mx-auto w-full max-w-6xl px-5 pt-12 pb-8 md:px-8 md:pt-20 md:pb-12">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h1 className="mt-3 max-w-3xl font-display text-4xl leading-tight text-ink md:text-6xl">{title}</h1>
      <p className="mt-5 max-w-2xl text-lg text-pretty text-muted">{lead}</p>
    </header>
  );
}

export function Photo({
  src,
  alt,
  caption,
  ratio = "3 / 2",
}: {
  src: string;
  alt: string;
  caption?: string;
  ratio?: "3 / 2" | "4 / 3" | "16 / 9";
}) {
  return (
    <figure>
      <div className="overflow-hidden rounded-xl bg-sand" style={{ aspectRatio: ratio }}>
        <img src={src} alt={alt} className="h-full w-full object-cover" />
      </div>
      {caption ? <figcaption className="mt-3 text-sm text-muted">{caption}</figcaption> : null}
    </figure>
  );
}
