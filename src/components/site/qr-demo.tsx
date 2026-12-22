import { useEffect, useState } from "react";
import { useI18n } from "@/lib/i18n/locale";
import { cta } from "./shell";

const TOKEN = "totolot://demo/lot/capucins";

export function QrDemo() {
  const { t } = useI18n();
  const [svg, setSvg] = useState("");
  const [done, setDone] = useState(false);

  useEffect(() => {
    let live = true;
    void import("qrcode").then(async (QR) => {
      const dark = getComputedStyle(document.documentElement).getPropertyValue("--color-night").trim() || "#3c1020";
      const markup = await QR.toString(TOKEN, {
        type: "svg",
        margin: 1,
        color: { dark, light: "#FFFFFF" },
      });
      if (live) setSvg(markup);
    });
    return () => {
      live = false;
    };
  }, []);

  return (
    <div className="grid gap-6 md:grid-cols-2">
      <div className="rounded-xl border border-night bg-white p-5">
        <p className="text-sm font-semibold text-blue">{t.qr.code}</p>
        <div
          className="mx-auto mt-4 max-w-56"
          dangerouslySetInnerHTML={{ __html: svg }}
        />
        <p className="mt-3 break-all text-sm text-night">{TOKEN}</p>
      </div>
      <div className="flex flex-col justify-center gap-4 rounded-xl bg-night p-6 text-white">
        <button type="button" className={cta("red")} onClick={() => setDone(true)}>
          {t.qr.scan}
        </button>
        {done ? (
          <p className="pop-in rounded-xl bg-red px-4 py-3 text-base font-semibold text-white" role="status">
            {t.qr.ok}
          </p>
        ) : null}
      </div>
    </div>
  );
}
