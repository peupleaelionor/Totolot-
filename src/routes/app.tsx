import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { HuntMap } from "@/components/app/hunt-map";
import { cta } from "@/components/site/shell";
import { appCopy } from "@/lib/app/copy";
import { noteWin, readHunt, type HuntProgress } from "@/lib/app/progress";
import { CITIES, cityById, distanceKm, placesFor, questionsFor, type Place, type Trivia } from "@/lib/app/world";
import { cityBoard, claimPrize } from "@/lib/claims.functions";
import { useI18n } from "@/lib/i18n/locale";
import { voterToken } from "@/lib/quiz/voter";

export const Route = createFileRoute("/app")({
  head: () => ({
    meta: [
      { title: "Totolot — Carte" },
      { name: "description", content: "La carte. Un point. Une question. Un lot." },
    ],
  }),
  component: HuntApp,
});

type Screen = "map" | "play" | "prize" | "profile" | "cities" | "lots";

function shuffle<T>(items: T[]) {
  const next = [...items];
  for (let index = next.length - 1; index > 0; index -= 1) {
    const swap = Math.floor(Math.random() * (index + 1));
    const hold = next[index];
    next[index] = next[swap];
    next[swap] = hold;
  }
  return next;
}

function HuntApp() {
  const { locale } = useI18n();
  const text = appCopy[locale];
  const [cityId, setCityId] = useState("bordeaux");
  const [screen, setScreen] = useState<Screen>("map");
  const [selectedId, setSelectedId] = useState<string | undefined>();
  const [user, setUser] = useState<{ lat: number; lng: number } | null>(null);
  const [round, setRound] = useState<Trivia[]>([]);
  const [step, setStep] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [failed, setFailed] = useState(false);
  const [fault, setFault] = useState("");
  const [award, setAward] = useState<{ code: string; prize: string } | null>(null);
  const [svg, setSvg] = useState("");
  const [progress, setProgress] = useState<HuntProgress | null>(null);
  const [board, setBoard] = useState<{ handle: string; points: number }[]>([]);
  const [points, setPoints] = useState(0);

  const city = cityById(cityId);
  const places = city.active ? placesFor(cityId) : [];
  const selected = places.find((place) => place.id === selectedId);
  const origin = user ?? { lat: city.lat, lng: city.lng };
  const nearest = useMemo(
    () =>
      [...places].sort(
        (a, b) => distanceKm(origin.lat, origin.lng, a.lat, a.lng) - distanceKm(origin.lat, origin.lng, b.lat, b.lng),
      ),
    [places, origin.lat, origin.lng],
  );

  useEffect(() => {
    setProgress(readHunt());
  }, []);

  useEffect(() => {
    if (!award) return;
    let live = true;
    void import("qrcode").then(async (QR) => {
      const markup = await QR.toString(award.code, { type: "svg", margin: 1, color: { dark: "#16171C", light: "#FFFFFF" } });
      if (live) setSvg(markup);
    });
    return () => {
      live = false;
    };
  }, [award]);

  function locate() {
    if (!navigator.geolocation) return;
    navigator.geolocation.getCurrentPosition((position) => {
      setUser({ lat: position.coords.latitude, lng: position.coords.longitude });
    });
  }

  function begin(place: Place) {
    const bank = shuffle(questionsFor(place.city));
    const count = bank.length > 1 && Math.random() < 0.5 ? 2 : 1;
    setRound(bank.slice(0, count).map((item) => mix(item)));
    setStep(0);
    setPicked(null);
    setFailed(false);
    setFault("");
    setAward(null);
    setScreen("play");
  }

  function mix(item: Trivia): Trivia {
    const order = shuffle(item.choices.map((_, index) => index));
    return {
      ...item,
      choices: order.map((index) => item.choices[index]),
      answer: order.indexOf(item.answer),
    };
  }

  async function choose(choice: number) {
    if (picked !== null || !round[step]) return;
    setPicked(choice);
    if (choice !== round[step].answer) {
      setFailed(true);
      return;
    }
    if (step + 1 < round.length) return;
    if (!selected) return;
    const handle = localStorage.getItem("totolot-handle") || (locale === "fr" ? "Joueur" : "Player");
    try {
      const result = await claimPrize({ data: { voter: voterToken(), placeId: selected.id, handle } });
      if (!result.ok) {
        setFault(text.closed);
        return;
      }
      setAward({ code: result.code, prize: locale === "fr" ? selected.prize.fr : selected.prize.en });
      if (result.fresh) setProgress(noteWin(selected.city, { code: result.code, placeId: selected.id, prize: selected.prize.fr }));
      setScreen("prize");
    } catch (error) {
      setFault(error instanceof Error ? error.message : "Erreur");
    }
  }

  function openProfile() {
    setScreen("profile");
    cityBoard({ data: { city: cityId, voter: voterToken() } }).then((result) => {
      setBoard(result.board);
      setPoints(result.points);
    });
  }

  const question = round[step];

  return (
    <div className="min-h-dvh bg-night">
      <div className="relative mx-auto min-h-dvh w-full max-w-lg overflow-hidden bg-white text-night">
        <div className="absolute inset-0">
          <HuntMap
            center={[city.lat, city.lng]}
            places={places}
            selectedId={selectedId}
            user={user}
            onSelect={(id) => {
              setSelectedId(id);
              setScreen("map");
            }}
          />
        </div>

        <header className="absolute inset-x-0 top-0 z-20 flex items-center justify-between gap-2 p-3">
          <button type="button" onClick={() => setScreen("cities")} className="min-h-11 rounded-full bg-white px-4 text-sm font-semibold shadow">
            {city.name}
            <span className="ml-2 text-red">{city.active ? text.open : text.ready}</span>
          </button>
          <button type="button" onClick={locate} className="min-h-11 rounded-full bg-night px-4 text-sm font-semibold text-white">
            {text.locate}
          </button>
        </header>

        {screen === "map" ? (
          <div className="absolute inset-x-0 bottom-16 z-20 px-3">
            {!city.active ? (
              <div className="rounded-2xl bg-night p-4 text-white">
                <p className="font-display text-3xl text-white">{city.name}</p>
                <p className="mt-2">{text.closed}</p>
              </div>
            ) : (
              <div className="rounded-2xl bg-white p-3 shadow-lg">
                <p className="text-sm font-semibold">{text.near}</p>
                <ul className="mt-2 grid gap-2">
                  {(selected ? [selected] : nearest.slice(0, 3)).map((place) => (
                    <li key={place.id}>
                      <button type="button" onClick={() => setSelectedId(place.id)} className="flex w-full items-center justify-between gap-3 text-left">
                        <span>
                          <span className="block font-semibold">{locale === "fr" ? place.name.fr : place.name.en}</span>
                          <span className="text-sm text-muted">
                            {place.area} · {distanceKm(origin.lat, origin.lng, place.lat, place.lng).toFixed(1)} {text.km}
                          </span>
                        </span>
                        <span className="rounded-full bg-gold px-3 py-1 text-sm font-semibold text-night">
                          {locale === "fr" ? place.prize.fr : place.prize.en}
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
                {selected ? (
                  <button type="button" className={cta("red") + " mt-3 w-full"} onClick={() => begin(selected)}>
                    {text.play}
                  </button>
                ) : null}
              </div>
            )}
          </div>
        ) : null}

        {screen === "play" && question ? (
          <div className="absolute inset-0 z-50 flex flex-col bg-white px-5 pt-8 pb-8">
            <p className="text-sm font-semibold text-red">
              {text.question} {step + 1}/{round.length}
            </p>
            <h1 className="mt-3 font-display text-4xl">{locale === "fr" ? question.prompt.fr : question.prompt.en}</h1>
            <div className="mt-6 grid gap-3">
              {question.choices.map((choice, index) => {
                const show = picked !== null && (index === question.answer || index === picked);
                return (
                  <button
                    key={choice.fr}
                    type="button"
                    disabled={picked !== null}
                    onClick={() => choose(index)}
                    className={
                      show && index === question.answer
                        ? "min-h-12 rounded-xl bg-gold px-4 py-3 text-left font-semibold text-night"
                        : show
                          ? "min-h-12 rounded-xl border-2 border-red px-4 py-3 text-left"
                          : "min-h-12 rounded-xl border border-night px-4 py-3 text-left"
                    }
                  >
                    {locale === "fr" ? choice.fr : choice.en}
                  </button>
                );
              })}
            </div>
            {picked !== null ? (
              <div className="mt-5">
                <p className="font-semibold">{failed ? text.no : text.yes}</p>
                {fault ? <p className="mt-2 text-sm">{fault}</p> : null}
                {failed || fault ? (
                  <button type="button" className={cta("red") + " mt-4"} onClick={() => setScreen("map")}>
                    {text.retry}
                  </button>
                ) : step + 1 < round.length ? (
                  <button
                    type="button"
                    className={cta("red") + " mt-4"}
                    onClick={() => {
                      setStep((value) => value + 1);
                      setPicked(null);
                    }}
                  >
                    {text.next}
                  </button>
                ) : null}
              </div>
            ) : null}
          </div>
        ) : null}

        {screen === "prize" && award ? (
          <div className="absolute inset-0 z-50 bg-night px-5 pt-10 pb-8 text-white">
            <p className="text-sm font-semibold text-gold">{text.prize}</p>
            <h1 className="mt-2 font-display text-5xl text-white">{award.prize}</h1>
            <p className="mt-2">{text.withdraw}</p>
            <div className="mx-auto mt-6 max-w-56 rounded-2xl bg-white p-3" dangerouslySetInnerHTML={{ __html: svg }} />
            <p className="mt-4 text-center font-display text-4xl tracking-[0.2em] text-gold">{award.code}</p>
            <p className="mt-2 text-center text-sm">{text.code}</p>
            <button type="button" className={cta("blue") + " mt-6 w-full"} onClick={() => setScreen("map")}>
              {text.map}
            </button>
          </div>
        ) : null}

        {screen === "cities" ? (
          <div className="absolute inset-0 z-30 overflow-y-auto bg-white px-4 pt-6 pb-24">
            <h1 className="font-display text-4xl">{text.cities}</h1>
            <ul className="mt-4 grid gap-2">
              {CITIES.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => {
                      setCityId(item.id);
                      setSelectedId(undefined);
                      setScreen("map");
                    }}
                    className="flex min-h-12 w-full items-center justify-between rounded-xl border border-night px-3"
                  >
                    <span className="font-semibold">{item.name}</span>
                    <span className={item.active ? "text-sm font-semibold text-red" : "text-sm text-muted"}>
                      {item.active ? text.open : text.ready}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        ) : null}

        {screen === "profile" ? (
          <div className="absolute inset-0 z-30 overflow-y-auto bg-white px-4 pt-6 pb-24">
            <h1 className="font-display text-4xl">{text.profile}</h1>
            <div className="mt-4 grid grid-cols-2 gap-2">
              <div className="rounded-xl bg-night p-4 text-white">
                <p className="text-sm">{text.streak}</p>
                <p className="font-display text-4xl text-gold">{progress?.streak ?? 0}</p>
                <p className="text-sm">{text.days}</p>
              </div>
              <div className="rounded-xl bg-gold p-4 text-night">
                <p className="text-sm">{text.points}</p>
                <p className="font-display text-4xl">{points}</p>
                <p className="text-sm">{city.name}</p>
              </div>
            </div>
            <h2 className="mt-6 font-display text-2xl">{text.badge}</h2>
            <ul className="mt-2 flex flex-wrap gap-2">
              {(progress?.badges ?? []).map((badge) => (
                <li key={badge} className="rounded-full bg-night px-3 py-1 text-sm text-white">
                  {text.badge} {cityById(badge.replace("explorateur-", "")).name}
                </li>
              ))}
            </ul>
            <h2 className="mt-6 font-display text-2xl">{text.board}</h2>
            <ol className="mt-2 grid gap-2">
              {board.map((row, index) => (
                <li key={`${row.handle}-${index}`} className="flex justify-between rounded-xl border border-night px-3 py-2">
                  <span>
                    {index + 1}. {row.handle}
                  </span>
                  <span className="tabular-nums">{row.points}</span>
                </li>
              ))}
              {board.length === 0 ? <li className="text-sm text-muted">{text.emptyBoard}</li> : null}
            </ol>
            <Link to="/valider" className="mt-6 inline-flex text-sm font-semibold underline">
              {text.validate}
            </Link>
          </div>
        ) : null}

        {screen === "lots" ? (
          <div className="absolute inset-0 z-30 overflow-y-auto bg-white px-4 pt-6 pb-24">
            <h1 className="font-display text-4xl">{text.lots}</h1>
            <ul className="mt-4 grid gap-2">
              {(progress?.lots ?? []).map((lot) => (
                <li key={lot.code} className="rounded-xl border border-night p-3">
                  <p className="font-display text-2xl tracking-widest">{lot.code}</p>
                  <p>{lot.prize}</p>
                </li>
              ))}
              {(progress?.lots ?? []).length === 0 ? <li className="text-muted">{text.noLots}</li> : null}
            </ul>
          </div>
        ) : null}

        <nav className="absolute inset-x-0 bottom-0 z-40 grid grid-cols-4 border-t border-night bg-white">
          {(
            [
              ["map", text.map],
              ["lots", text.lots],
              ["profile", text.profile],
              ["cities", text.cities],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => (id === "profile" ? openProfile() : setScreen(id))}
              className={"min-h-14 text-xs font-semibold " + (screen === id ? "text-red" : "text-night")}
            >
              {label}
            </button>
          ))}
        </nav>
      </div>
    </div>
  );
}
