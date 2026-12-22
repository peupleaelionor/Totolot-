import { useEffect, useState } from "react";
import { cta } from "@/components/site/shell";
import type { Locale } from "@/lib/i18n/dictionaries";
import { quizCopy } from "@/lib/quiz/copy";
import { voterToken } from "@/lib/quiz/voter";
import { dayStatus, publishPost } from "@/lib/posts.functions";

export function PublishBox({
  locale,
  kind,
  score,
  total,
  theme,
}: {
  locale: Locale;
  kind: "jour" | "manche" | "battle";
  score: number;
  total: number;
  theme: string;
}) {
  const text = quizCopy[locale];
  const [handle, setHandle] = useState("");
  const [status, setStatus] = useState<{ posts: number; gain: boolean } | null>(null);
  const [note, setNote] = useState("");

  useEffect(() => {
    const saved = localStorage.getItem("totolot-handle") ?? "";
    setHandle(saved);
    dayStatus({ data: { token: voterToken() } }).then(setStatus);
  }, []);

  async function send() {
    const name = handle.trim();
    if (name.length < 2) return;
    localStorage.setItem("totolot-handle", name);
    try {
      const result = await publishPost({
        data: { token: voterToken(), handle: name, kind, score, total, theme },
      });
      if (!result.ok) {
        setNote(text.capped);
        setStatus({ posts: result.posts, gain: result.gain });
        return;
      }
      setNote(result.gain ? text.published : text.published);
      setStatus({ posts: result.posts, gain: result.gain || Boolean(status?.gain) });
    } catch {
      setNote(locale === "fr" ? "Pas publié." : "Not posted.");
    }
  }

  async function share() {
    const line = `Totolot ${score}/${total} · ${theme}`;
    if (navigator.share) {
      await navigator.share({ title: "Totolot", text: line, url: location.origin }).catch(() => undefined);
      return;
    }
    await navigator.clipboard.writeText(line).catch(() => undefined);
    setNote(line);
  }

  return (
    <div className="mt-4 rounded-xl bg-white p-4 text-night">
      <p className="text-sm">{text.capHint}</p>
      <p className="mt-1 text-sm tabular-nums">
        {text.pubs} {status?.posts ?? 0}/3 · {text.gain} {status?.gain ? text.gainTaken : text.gainOpen}
      </p>
      <label className="mt-3 block text-sm font-semibold" htmlFor="handle">
        {text.handle}
      </label>
      <input
        id="handle"
        value={handle}
        maxLength={16}
        onChange={(event) => setHandle(event.target.value)}
        className="mt-1 min-h-11 w-full rounded-xl border border-night px-3"
      />
      <div className="mt-3 flex flex-col gap-2">
        <button type="button" className={cta("red")} onClick={send} disabled={(status?.posts ?? 0) >= 3}>
          {text.publish}
        </button>
        <button type="button" className={cta("ghost")} onClick={share}>
          {text.share}
        </button>
      </div>
      {note ? <p className="mt-3 font-semibold">{note}</p> : null}
    </div>
  );
}
