import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { PageIntro, SiteShell, cta } from "@/components/site/shell";
import { appCopy } from "@/lib/app/copy";
import { readClaim, redeemClaim } from "@/lib/claims.functions";
import { useI18n } from "@/lib/i18n/locale";

export const Route = createFileRoute("/valider")({
  head: () => ({
    meta: [
      { title: "Totolot — Valider un lot" },
      { name: "description", content: "Le comptoir vérifie le code et remet le lot." },
    ],
  }),
  component: ValidatePage,
});

function ValidatePage() {
  const { locale } = useI18n();
  const text = appCopy[locale];
  const [code, setCode] = useState("");
  const [prize, setPrize] = useState("");
  const [note, setNote] = useState("");
  const [ready, setReady] = useState(false);

  async function lookup() {
    const result = await readClaim({ data: { code } });
    if (!result.ok) {
      setReady(false);
      setPrize("");
      setNote(text.missing);
      return;
    }
    setPrize(result.prize);
    setReady(result.status === "ready");
    setNote(result.status === "ready" ? text.withdraw : text.already);
  }

  async function give() {
    const result = await redeemClaim({ data: { code } });
    if (result.ok) {
      setReady(false);
      setNote(text.given);
      return;
    }
    setNote(result.reason === "used" ? text.already : text.missing);
  }

  return (
    <SiteShell>
      <PageIntro title={text.validate} lead={text.withdraw} />
      <div className="px-4 pb-10">
        <label className="text-sm font-semibold" htmlFor="code">
          {text.code}
        </label>
        <input
          id="code"
          value={code}
          onChange={(event) => setCode(event.target.value.toUpperCase())}
          className="mt-1 min-h-12 w-full rounded-xl border border-night px-3 font-display text-2xl tracking-widest"
          autoCapitalize="characters"
        />
        <button type="button" className={cta("navy") + " mt-3 w-full"} onClick={lookup}>
          {text.lookup}
        </button>
        {prize ? <p className="mt-4 font-display text-4xl">{prize}</p> : null}
        {note ? <p className="mt-2 font-semibold">{note}</p> : null}
        {ready ? (
          <button type="button" className={cta("red") + " mt-4 w-full"} onClick={give}>
            {text.give}
          </button>
        ) : null}
      </div>
    </SiteShell>
  );
}
