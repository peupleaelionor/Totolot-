import { dossierOf } from "@/lib/edition/places";

export function PlaceFile({ id }: { id: string }) {
  const place = dossierOf(id);
  if (!place) return null;
  return (
    <section className="place-file" aria-label={`Autour de ${place.hook}`}>
      <div>
        <p className="eyebrow">À retenir</p>
        <ul>
          {place.facts.map((fact) => (
            <li key={fact}>{fact}</li>
          ))}
        </ul>
      </div>
      <div>
        <p className="eyebrow">Juste à côté</p>
        <ul>
          {place.around.map((spot) => (
            <li key={spot.name}>
              <strong>{spot.name}.</strong> {spot.fact}
            </li>
          ))}
        </ul>
      </div>
      <div>
        <p className="eyebrow">Autour de la ville</p>
        <ul>
          {place.towns.map((spot) => (
            <li key={spot.name}>
              <strong>{spot.name}.</strong> {spot.fact}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
