import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";

const KEY = "totolot-first-day";

const slides = [
  {
    image: "/onboarding/nuit.jpg",
    title: "Tu regardes. Tu réponds.",
    text: "Cinq villes pour commencer. Une question à chaque fois. Si c’est juste, tu gardes l’info.",
  },
  {
    image: "/onboarding/journal.jpg",
    title: "Autour, il y a encore plus.",
    text: "Chaque ville a ses quartiers et ses voisines. Ça reste dans ton journal, sur cet appareil.",
  },
  {
    image: "/chests/open.jpg",
    title: "Bordeaux en premier.",
    text: "La statue tout en haut casse ses chaînes. Le coffre, lui, ne s’ouvre qu’aux Quinconces.",
  },
];

export function FirstDay() {
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    setOpen(localStorage.getItem(KEY) !== "1");
  }, []);

  if (!open) return null;
  const slide = slides[index];
  const last = index === slides.length - 1;

  function close() {
    localStorage.setItem(KEY, "1");
    setOpen(false);
  }

  return (
    <div className="first-day" role="dialog" aria-label="Premier jour">
      <img src={slide.image} alt="" />
      <div className="first-day-copy">
        <p className="eyebrow">
          {index + 1} / {slides.length}
        </p>
        <h1>{slide.title}</h1>
        <p>{slide.text}</p>
        {last ? (
          <Link to="/treasure/$id" params={{ id: "bordeaux" }} className="gold-button" onClick={close}>
            Partir à Bordeaux
          </Link>
        ) : (
          <button type="button" className="gold-button" onClick={() => setIndex((value) => value + 1)}>
            Continuer
          </button>
        )}
        <button type="button" className="text-link" onClick={close}>
          Plus tard
        </button>
      </div>
    </div>
  );
}
