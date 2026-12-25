import { Link, useRouterState } from "@tanstack/react-router";
import { Compass, Flame, Map, Package, UserRound } from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";
import { editionTreasures } from "@/lib/edition/catalog";
import { resumeTarget } from "@/lib/edition/path";
import { editionStreak, readEdition } from "@/lib/edition/progress";

const nav = [
  { to: "/", label: "Explorer", icon: Compass },
  { to: "/map", label: "Carte", icon: Map },
  { to: "/treasures", label: "Coffres", icon: Package, chest: true },
  { to: "/journal", label: "Journal", icon: CompassRoseIcon },
  { to: "/profile", label: "Profil", icon: UserRound },
] as const;

function CompassRoseIcon({ size = 22 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" fill="none" aria-hidden="true">
      <circle cx="50" cy="50" r="34" stroke="currentColor" strokeWidth="3" />
      <path d="M50 8 58 42 92 50 58 58 50 92 42 58 8 50 42 42Z" fill="currentColor" />
    </svg>
  );
}

export function Brand() {
  return (
    <span className="brand">
      <span className="brand-mark" aria-hidden="true">
        <svg viewBox="0 0 38 46">
          <path d="M19 2c8 0 15 6 15 15 0 11-15 27-15 27S4 28 4 17C4 8 11 2 19 2z" stroke="currentColor" fill="none" />
        </svg>
        <svg viewBox="0 0 24 24">
          <path d="M4 10h16v10H4zM7 10V7a5 5 0 0 1 10 0v3" stroke="currentColor" fill="none" />
        </svg>
      </span>
      <span>
        <span className="wordmark">TOTOLOT</span>
        <span className="brand-tagline">L’AVENTURE EST PARTOUT</span>
      </span>
    </span>
  );
}

export function EditionShell({ children }: { children: ReactNode }) {
  const path = useRouterState({ select: (state) => state.location.pathname });
  const [streak, setStreak] = useState(0);
  const [now, setNow] = useState<string | null>(null);

  useEffect(() => {
    const sync = () => {
      setStreak(editionStreak(readEdition().dates));
      const target = resumeTarget();
      setNow(target ? target.id : null);
    };
    sync();
    window.addEventListener("totolot-edition", sync);
    if (import.meta.env.PROD && "serviceWorker" in navigator) {
      void navigator.serviceWorker.register("/totolot-sw.js").catch(() => undefined);
    }
    return () => window.removeEventListener("totolot-edition", sync);
  }, []);

  return (
    <div className="edition">
      <div className="app-shell">
        <header className="app-header">
          <Link to="/" aria-label="Totolot, accueil">
            <Brand />
          </Link>
          <div className="header-actions">
            <span className="streak-mini">
              <Flame size={16} />
              {streak}
              <span>jours</span>
            </span>
            <Link to="/profile" className="avatar-button" aria-label="Profil">
              <UserRound size={16} />
            </Link>
          </div>
        </header>
        {now && !path.startsWith(`/treasure/${now}`) ? (
          <Link to="/treasure/$id" params={{ id: now }} className="now-bar">
            Continuer · {editionTreasures.find((item) => item.id === now)?.city}
          </Link>
        ) : null}
        <main>{children}</main>
      </div>
      <nav className="bottom-nav" aria-label="Navigation">
        {nav.map((item) => {
          const Icon = item.icon;
          const active = item.to === "/" ? path === "/" : path.startsWith(item.to);
          return (
            <Link key={item.to} to={item.to} className={`${active ? "active" : ""} ${"chest" in item ? "treasure-nav" : ""}`}>
              <span className="nav-icon">
                <Icon size={22} />
              </span>
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
