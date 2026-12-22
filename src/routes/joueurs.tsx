import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { cta, PageIntro, SiteShell } from "@/components/site/shell";
import { useI18n } from "@/lib/i18n/locale";

export const Route = createFileRoute("/joueurs")({
  head: () => ({
    meta: [
      { title: "Totolot — Portefeuille" },
      { name: "description", content: "Portefeuille de démonstration Totolot, enregistré sur cet appareil seulement." },
    ],
  }),
  component: WalletPage,
});

type Saved = { score: number; total: number; at: number };

function WalletPage() {
  const { t, formatDay } = useI18n();
  const [saved, setSaved] = useState<Saved | null>(null);

  useEffect(() => {
    const raw = localStorage.getItem("totolot-score");
    if (!raw) return;
    try {
      const parsed = JSON.parse(raw) as Saved;
      if (typeof parsed.score === "number") setSaved(parsed);
    } catch {
      setSaved(null);
    }
  }, []);

  const open = (saved?.score ?? 0) >= 8;

  return (
    <SiteShell>
      <PageIntro title={t.wallet.title} lead={t.wallet.lead} />
      <div className="mx-auto grid w-full max-w-3xl gap-4 px-5 pb-16 md:px-8">
        {saved ? (
          <p className="rounded-xl bg-night p-6 text-white">
            <span className="block text-sm">{t.wallet.score}</span>
            <span className="font-display text-6xl tabular-nums">
              {saved.score}/{saved.total}
            </span>
            <span className="mt-2 block text-sm">{formatDay(new Date(saved.at))}</span>
          </p>
        ) : (
          <p>{t.wallet.empty}</p>
        )}
        <p className={"rounded-xl px-4 py-4 text-base font-semibold text-white " + (open ? "bg-red" : "bg-blue")}>
          {open ? t.wallet.open : t.wallet.locked}
        </p>
        <p>{t.wallet.need}</p>
        <Link to="/jouer" search={{ jour: false, duel: false }} className={cta("red")}>
          {t.home.play}
        </Link>
      </div>
    </SiteShell>
  );
}
