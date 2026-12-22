import { Link } from "@tanstack/react-router";
import { cta, SiteShell } from "./shell";
import { useI18n } from "@/lib/i18n/locale";

export function NotFoundPage() {
  const { t } = useI18n();
  return (
    <SiteShell>
      <div className="mx-auto max-w-xl px-5 py-24">
        <h1 className="font-display text-5xl">{t.notFound.title}</h1>
        <Link to="/" className={cta("red") + " mt-8"}>
          {t.notFound.back}
        </Link>
      </div>
    </SiteShell>
  );
}
