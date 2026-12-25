import { Link, useRouterState } from "@tanstack/react-router";
import { BookOpen, Compass, Map, Package, UserRound } from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";
import { editionStreak, readEdition } from "@/lib/edition/progress";

const nav = [
  { to: "/", label: "Explorer", icon: Compass },
  { to: "/map", label: "Carte", icon: Map },
  { to: "/treasures", label: "Coffres", icon: Package },
  { to: "/journal", label: "Journal", icon: BookOpen },
  { to: "/profile", label: "Profil", icon: UserRound },
] as const;

export function EditionShell({ children }: { children: ReactNode }) {
  const path = useRouterState({ select: (state) => state.location.pathname });
  const [streak, setStreak] = useState(0);

  useEffect(() => {
    const sync = () => setStreak(editionStreak(readEdition().dates));
    sync();
    window.addEventListener("totolot-edition", sync);
    return () => window.removeEventListener("totolot-edition", sync);
  }, []);

  return (
    <div className="edition">
      <header className="edition-header">
        <Link to="/" className="edition-brand" aria-label="Totolot, accueil">
          <span className="edition-mark" aria-hidden="true" />
          <span>
            <strong>TOTOLOT</strong>
            <small>L’aventure est partout</small>
          </span>
        </Link>
        <p className="edition-streak">
          {streak} <span>jour{streak > 1 ? "s" : ""}</span>
        </p>
      </header>
      <main className="edition-main">{children}</main>
      <p className="edition-note">
        Édition découverte. Cinq énigmes, sans coffre physique.{" "}
        <Link to="/atelier">La manche et les lots</Link>
      </p>
      <nav className="edition-nav" aria-label="Navigation">
        {nav.map((item) => {
          const Icon = item.icon;
          const active = path === item.to;
          return (
            <Link key={item.to} to={item.to} className={active ? "is-active" : ""}>
              <Icon size={20} strokeWidth={1.6} />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
