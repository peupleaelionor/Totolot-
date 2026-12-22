import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, Pause, Play, X } from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";
import { useI18n } from "@/lib/i18n/locale";
import { cn } from "@/lib/cn";

const tap =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 text-base font-semibold transition-colors duration-150 ease-out active:scale-[0.96] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-night";

export function cta(tone: "wine" | "red" | "ghost" | "light" | "navy" | "blue" = "red") {
  return cn(
    tap,
    (tone === "wine" || tone === "red") && "bg-night text-white hover:bg-gold hover:text-night",
    tone === "blue" && "bg-gold text-night hover:bg-night hover:text-white",
    tone === "navy" && "bg-night text-white hover:bg-gold hover:text-night",
    tone === "ghost" && "border border-night bg-white text-night hover:bg-night hover:text-white",
    tone === "light" && "border border-white text-white hover:bg-white hover:text-night",
  );
}

function Mark() {
  return (
    <svg viewBox="0 0 40 48" className="size-9 text-night" aria-hidden>
      <path
        fill="currentColor"
        d="M20 1.2C12 1.2 5.5 7.5 5.5 15.6 5.5 26.6 20 46.5 20 46.5S34.5 26.6 34.5 15.6C34.5 7.5 28 1.2 20 1.2z"
      />
      <rect x="12" y="12" width="16" height="11" rx="1.4" fill="var(--color-gold)" />
      <path d="M12 15.2h16" stroke="currentColor" strokeWidth="1.4" />
      <rect x="17.3" y="16.1" width="5.4" height="4.2" rx="0.6" fill="currentColor" />
    </svg>
  );
}

export function SiteShell({ children }: { children: ReactNode }) {
  const { t } = useI18n();
  return (
    <div className="min-h-screen bg-white text-night">
      <a
        href="#contenu"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-white focus:px-4 focus:py-2"
      >
        {t.nav.skip}
      </a>
      <Header />
      <main id="contenu">{children}</main>
      <Footer />
    </div>
  );
}

function Header() {
  const { t, locale, setLocale } = useI18n();
  const [open, setOpen] = useState(false);
  const [motion, setMotion] = useState(true);
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const links = [
    { to: "/jouer" as const, label: t.nav.play },
    { to: "/evenements" as const, label: t.nav.events },
    { to: "/carte" as const, label: t.nav.map },
    { to: "/partenaires" as const, label: t.nav.offer },
    { to: "/a-propos" as const, label: t.nav.about },
  ];

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (localStorage.getItem("totolot-motion") === "off") {
      setMotion(false);
      document.documentElement.dataset.motion = "off";
    }
  }, []);

  function toggleMotion() {
    const next = !motion;
    setMotion(next);
    document.documentElement.dataset.motion = next ? "on" : "off";
    localStorage.setItem("totolot-motion", next ? "on" : "off");
  }

  return (
    <header className="sticky top-0 z-40 border-b border-gold bg-white text-night">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-3 px-5 py-3 md:px-8">
        <Link
          to="/"
          className="flex items-center gap-2.5 rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-night"
        >
          <Mark />
          <span className="font-display text-xl">Totolot</span>
        </Link>
        <nav className="hidden items-center gap-5 lg:flex" aria-label="Principal">
          {links.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="text-sm text-night hover:underline"
              activeProps={{ className: "text-night underline" }}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleMotion}
            aria-pressed={!motion}
            className="grid size-11 place-items-center rounded-full border border-night text-night focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-night"
          >
            <span className="sr-only">{t.nav.motion}</span>
            {motion ? <Pause className="size-4" aria-hidden /> : <Play className="size-4" aria-hidden />}
          </button>
          <div className="flex rounded-full border border-night" role="group" aria-label="Language">
            {(["fr", "en"] as const).map((code) => (
              <button
                key={code}
                type="button"
                aria-pressed={locale === code}
                onClick={() => setLocale(code)}
                className={cn(
                  "min-h-11 min-w-11 rounded-full text-sm font-semibold",
                  locale === code ? "bg-night text-white" : "text-night",
                )}
              >
                {code.toUpperCase()}
              </button>
            ))}
          </div>
          <Link to="/partenaires" className={cn(cta("red"), "hidden md:inline-flex")}>
            {t.nav.partner}
          </Link>
          <button
            type="button"
            className="grid size-11 place-items-center rounded-full border border-night lg:hidden"
            aria-expanded={open}
            aria-controls="menu-mobile"
            onClick={() => setOpen((v) => !v)}
          >
            <span className="sr-only">{open ? "Fermer" : "Menu"}</span>
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>
      <div
        className={cn(
          "grid transition-[grid-template-rows] duration-200 ease-out lg:hidden",
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
        )}
      >
        <div className="overflow-hidden" inert={open ? undefined : true}>
          <nav id="menu-mobile" className="flex flex-col gap-1 border-t border-gold px-5 py-4">
            {links.map((item) => (
              <Link key={item.to} to={item.to} className="flex min-h-11 items-center rounded-xl px-3 text-night">
                {item.label}
              </Link>
            ))}
            <Link to="/partenaires" className={cn(cta("red"), "mt-2")}>
              {t.nav.partner}
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}

function Footer() {
  const { t } = useI18n();
  const links = [
    { to: "/comment-ca-marche" as const, label: t.how.title },
    { to: "/faq" as const, label: "FAQ" },
    { to: "/securite" as const, label: t.safety.title },
    { to: "/joueurs" as const, label: t.wallet.title },
    { to: "/commerce" as const, label: t.merchant.title },
    { to: "/mentions" as const, label: t.legal.mentions },
    { to: "/confidentialite" as const, label: t.legal.privacy },
    { to: "/reglement" as const, label: t.legal.rules },
    { to: "/contact" as const, label: "Contact" },
  ];
  return (
    <footer className="border-t border-night bg-night text-white">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-5 py-10 md:px-8">
        <p className="font-display text-3xl text-gold">{t.signature}</p>
        <ul className="flex flex-wrap gap-x-5 gap-y-2">
          {links.map((item) => (
            <li key={item.to}>
              <Link to={item.to} className="text-sm text-white underline-offset-4 hover:underline">
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
        <p className="max-w-xl text-sm text-white">{t.footerNote}</p>
      </div>
    </footer>
  );
}

export function PageIntro({ kicker, title, lead }: { kicker?: string; title: string; lead?: string }) {
  return (
    <header className="mx-auto w-full max-w-6xl px-5 pt-12 pb-6 md:px-8 md:pt-16">
      {kicker ? <p className="text-sm font-semibold text-blue">{kicker}</p> : null}
      <h1 className="mt-2 max-w-3xl font-display text-4xl leading-tight text-night md:text-6xl">{title}</h1>
      {lead ? <p className="mt-4 max-w-xl text-lg text-night">{lead}</p> : null}
    </header>
  );
}
