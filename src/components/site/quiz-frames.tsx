import { useI18n } from "@/lib/i18n/locale";

export function QuizFrames() {
  const { t } = useI18n();
  const question = t.questions[0];
  if (!question) return null;

  return (
    <div className="grid gap-4 lg:grid-cols-3">
      <figure className="rounded-xl border border-night bg-white p-5">
        <figcaption className="text-sm font-semibold text-blue">{t.how.frames[0]}</figcaption>
        <p className="mt-6 font-display text-3xl">{t.play.title}</p>
        <p className="mt-2 text-night">{t.play.lead}</p>
        <p className="mt-6 inline-flex min-h-11 items-center rounded-full bg-red px-5 text-base font-semibold text-white">
          {t.play.start}
        </p>
      </figure>
      <figure className="rounded-xl border border-night bg-white p-5">
        <figcaption className="text-sm font-semibold text-blue">{t.how.frames[1]}</figcaption>
        <p className="mt-4 text-sm tabular-nums">1 / 10</p>
        <p className="mt-2 font-display text-2xl">{question.prompt}</p>
        <ul className="mt-4 grid gap-2">
          {question.choices.map((choice, index) => (
            <li
              key={choice}
              className={
                index === question.answer
                  ? "rounded-xl bg-blue px-3 py-3 text-white"
                  : "rounded-xl border border-night px-3 py-3 text-night"
              }
            >
              {choice}
            </li>
          ))}
        </ul>
      </figure>
      <figure className="rounded-xl bg-night p-5 text-white">
        <figcaption className="text-sm font-semibold text-white">{t.how.frames[2]}</figcaption>
        <p className="mt-6 text-sm">{t.play.score}</p>
        <p className="font-display text-6xl tabular-nums">8/10</p>
        <p className="mt-4 rounded-xl bg-red px-3 py-3 text-base font-semibold text-white">{t.play.high}</p>
      </figure>
    </div>
  );
}
