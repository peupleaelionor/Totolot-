import { useI18n } from "@/lib/i18n/locale";

const SAMPLE = [
  { key: "visits" as const, value: 128 },
  { key: "claimed" as const, value: 17 },
  { key: "shops" as const, value: 1 },
];

export function DashboardMock() {
  const { t, formatDay } = useI18n();
  const sampleDay = new Date(2026, 5, 1);

  return (
    <section className="rounded-xl border border-night bg-white p-5 md:p-8">
      <div className="flex flex-wrap items-center gap-3">
        <h2 className="font-display text-3xl">{t.dash.title}</h2>
        <p className="rounded-full bg-red px-3 py-1 text-base font-semibold text-white">{t.dash.badge}</p>
      </div>
      <p className="mt-3 max-w-xl text-night">{t.dash.lead}</p>
      <p className="mt-2 text-sm text-night">{formatDay(sampleDay)}</p>
      <ul className="mt-6 grid gap-3 sm:grid-cols-3">
        {SAMPLE.map((item) => (
          <li key={item.key} className="rounded-xl bg-night p-5 text-white">
            <p className="font-display text-5xl tabular-nums">{item.value}</p>
            <p className="mt-1 text-white">{t.dash[item.key]}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
