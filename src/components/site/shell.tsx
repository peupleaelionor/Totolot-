import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, Pause, Play, X } from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";
import { useI18n } from "@/lib/i18n/locale";
import { cn } from "@/lib/cn";

const tap =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 text-base font-semibold transition-transform duration-150 ease-out active:scale-[0.96] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue";

export function cta(tone: "wine" | "red" | "ghost" | "light" | "navy" | "blue" = "red") {
  return cn(
    tap,
    (tone === "wine" || tone === "red") && "bg-red text-white hover:bg-night",
    tone === "blue" && "bg-blue text-white hover:bg-night",
    tone === "navy" && "bg-night text-white hover:bg-blue",
    tone === "ghost" && "border border-night bg-white text-night hover:bg-night hover:text-white",
    tone === "light" && "border border-white text-white hover:bg-white hover:text-night",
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
    <header className="sticky top-0 z-40 border-b border-night bg-night text-white">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-3 px-5 py-3 md:px-8">
        <Link to="/" className="flex items-center gap-2.5 rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
          <span className="grid size-9 place-items-center rounded-full bg-blue text-lg text-white" aria-hidden>
            T
          </span>
          <span className="font-display text-xl">Totolot</span>
        </Link>
        <nav className="hidden items-center gap-5 lg:flex" aria-label="Principal">
          {links.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="text-sm text-white hover:underline"
              activeProps={{ className: "text-white underline" }}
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
            className="grid size-11 place-items-center rounded-full border border-white text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <span className="sr-only">{t.nav.motion}</span>
            {motion ? <Pause className="size-4" aria-hidden /> : <Play className="size-4" aria-hidden />}
          </button>
          <div className="flex rounded-full border border-white" role="group" aria-label="Language">
            {(["fr", "en"] as const).map((code) => (
              <button
                key={code}
                type="button"
                aria-pressed={locale === code}
                onClick={() => setLocale(code)}
                className={cn(
                  "min-h-11 min-w-11 rounded-full text-sm font-semibold",
                  locale === code ? "bg-white text-night" : "text-white",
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
            className="grid size-11 place-items-center rounded-full border border-white lg:hidden"
            aria-expanded={open}
            aria-controls="menu-mobile"
            onClick={() => setOpen((v) => !v)}
          >
            <span className="sr-only">{open ? "Fermer" : "Menu"}</span>
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>
      <div className={cn("grid transition-[grid-template-rows] duration-200 ease-out lg:hidden", open ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}>
        <div className="overflow-hidden" inert={open ? undefined : true}>
          <nav id="menu-mobile" className="flex flex-col gap-1 border-t border-white px-5 py-4">
            {links.map((item) => (
              <Link key={item.to} to={item.to} className="flex min-h-11 items-center rounded-xl px-3 text-white">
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
        <p className="font-display text-3xl">{t.signature}</p>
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
      {kicker ? <p className="text-sm font-medium text-blue">{kicker}</p> : null}
      <h1 className="mt-2 max-w-3xl font-display text-4xl leading-tight text-night md:text-6xl">{title}</h1>
      {lead ? <p className="mt-4 max-w-xl text-lg text-night">{lead}</p> : null}
    </header>
  );
}
