import { Link, useRouterState } from "@tanstack/react-router";
import { Crown, MapPin, MessagesSquare, Pause, Play, Swords } from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";
import { appCopy } from "@/lib/app/copy";
import { quizCopy } from "@/lib/quiz/copy";
import { useI18n } from "@/lib/i18n/locale";
import { cn } from "@/lib/cn";

const tap =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 text-base font-semibold transition-colors duration-150 ease-out active:scale-[0.96] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-night disabled:opacity-40";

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

export function Mark({ className = "size-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 84" className={className} aria-hidden>
      <path
        fill="var(--color-red)"
        d="M32 2C16.5 2 4 14.2 4 29.4 4 48 32 82 32 82s28-34 28-52.6C60 14.2 47.5 2 32 2z"
      />
      <path fill="var(--color-gold)" d="M18 34h28l-2-10H20z" />
      <rect x="28" y="21" width="8" height="3.5" rx="1.2" fill="var(--color-gold)" />
      <rect x="16" y="34" width="32" height="18" rx="3" fill="var(--color-gold)" />
      <circle cx="32" cy="36" r="9" fill="var(--color-gold)" />
      <circle cx="32" cy="36" r="6.2" fill="#ffffff" />
    </svg>
  );
}

export function SiteShell({ children }: { children: ReactNode }) {
  const { t } = useI18n();
  return (
    <div className="min-h-screen bg-night">
      <a
        href="#contenu"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-white focus:px-4 focus:py-2"
      >
        {t.nav.skip}
      </a>
      <div className="relative mx-auto flex min-h-screen w-full max-w-lg flex-col bg-white pb-16 text-night">
        <Header />
        <main id="contenu" className="flex-1 pb-6">
          {children}
        </main>
        <Footer />
        <Dock />
      </div>
    </div>
  );
}

function Header() {
  const { t, locale, setLocale } = useI18n();
  const [motion, setMotion] = useState(true);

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
    <header className="sticky top-0 z-40 border-b border-night bg-white text-night">
      <div className="flex items-center justify-between gap-3 px-4 py-3">
        <Link
          to="/"
          className="flex items-center gap-2.5 rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-night"
        >
          <Mark />
          <span className="font-display text-xl">Totolot</span>
        </Link>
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
        </div>
      </div>
    </header>
  );
}

function Dock() {
  const { t, locale } = useI18n();
  const game = quizCopy[locale];
  const hunt = appCopy[locale];
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const items = [
    { to: "/app" as const, label: hunt.map, icon: MapPin },
    { to: "/jouer" as const, label: t.nav.play, icon: Swords },
    { to: "/mur" as const, label: game.wall, icon: MessagesSquare },
    { to: "/couronnes" as const, label: game.crowns, icon: Crown },
  ];
  return (
    <nav
      className="fixed bottom-0 left-1/2 z-40 grid w-full max-w-lg -translate-x-1/2 grid-cols-4 border-t border-night bg-white"
      aria-label="Principal"
    >
      {items.map((item) => {
        const Icon = item.icon;
        const on = pathname === item.to;
        return (
          <Link
            key={item.to}
            to={item.to}
            className={cn("flex min-h-14 flex-col items-center justify-center gap-0.5 text-[11px] font-semibold", on ? "text-red" : "text-night")}
          >
            <Icon className="size-5" aria-hidden />
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}

function Footer() {
  const { t } = useI18n();
  const links = [
    { to: "/faq" as const, label: "FAQ" },
    { to: "/partenaires" as const, label: t.nav.offer },
    { to: "/a-propos" as const, label: t.nav.about },
    { to: "/mentions" as const, label: t.legal.mentions },
    { to: "/confidentialite" as const, label: t.legal.privacy },
    { to: "/reglement" as const, label: t.legal.rules },
    { to: "/contact" as const, label: "Contact" },
  ];
  return (
    <footer className="border-t border-night px-4 py-6 pb-4">
      <p className="font-display text-2xl">{t.signature}</p>
      <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-2">
        {links.map((item) => (
          <li key={item.to}>
            <Link to={item.to} className="text-sm underline-offset-4 hover:underline">
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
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
