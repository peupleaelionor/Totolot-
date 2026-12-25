import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";

const KEY = "totolot-first-day";

const slides = [
  {
    image: "/onboarding/nuit.jpg",
    title: "L’aventure est partout.",
    text: "Un lieu. Une question. Un fragment, même si le coffre est loin.",
  },
  {
    image: "/onboarding/journal.jpg",
    title: "Le journal reste à vous.",
    text: "Rien n’est publié. La photo, s’il y en a une, ne quitte pas cet appareil.",
  },
  {
    image: "/chests/open.jpg",
    title: "Bordeaux ouvre le chemin.",
    text: "Quatre étapes. Le coffre ne s’ouvre qu’aux Quinconces.",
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
