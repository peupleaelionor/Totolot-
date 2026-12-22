export type Town = { slug: string; name: string; area: string };

export const TOWNS: Town[] = [
  { slug: "ambares-et-lagrave", name: "Ambarès-et-Lagrave", area: "Gironde" },
  { slug: "bassens", name: "Bassens", area: "Gironde" },
  { slug: "carbon-blanc", name: "Carbon-Blanc", area: "Gironde" },
  { slug: "saint-loubes", name: "Saint-Loubès", area: "Gironde" },
  { slug: "creon", name: "Créon", area: "Gironde" },
  { slug: "cadillac", name: "Cadillac", area: "Gironde" },
  { slug: "la-reole", name: "La Réole", area: "Gironde" },
  { slug: "blaye", name: "Blaye", area: "Gironde" },
  { slug: "pauillac", name: "Pauillac", area: "Gironde" },
  { slug: "lacanau", name: "Lacanau", area: "Gironde" },
  { slug: "sarlat", name: "Sarlat-la-Canéda", area: "Dordogne" },
  { slug: "bergerac", name: "Bergerac", area: "Dordogne" },
  { slug: "mussidan", name: "Mussidan", area: "Dordogne" },
  { slug: "salers", name: "Salers", area: "Cantal" },
  { slug: "murol", name: "Murol", area: "Puy-de-Dôme" },
  { slug: "blesle", name: "Blesle", area: "Haute-Loire" },
  { slug: "pont-aven", name: "Pont-Aven", area: "Finistère" },
  { slug: "locronan", name: "Locronan", area: "Finistère" },
  { slug: "josselin", name: "Josselin", area: "Morbihan" },
  { slug: "honfleur", name: "Honfleur", area: "Calvados" },
  { slug: "beuvron", name: "Beuvron-en-Auge", area: "Calvados" },
  { slug: "cassel", name: "Cassel", area: "Nord" },
  { slug: "le-crotoy", name: "Le Crotoy", area: "Somme" },
  { slug: "saint-valery", name: "Saint-Valery-sur-Somme", area: "Somme" },
  { slug: "gerberoy", name: "Gerberoy", area: "Oise" },
  { slug: "moret", name: "Moret-sur-Loing", area: "Seine-et-Marne" },
  { slug: "provins", name: "Provins", area: "Seine-et-Marne" },
  { slug: "montsoreau", name: "Montsoreau", area: "Maine-et-Loire" },
  { slug: "langeais", name: "Langeais", area: "Indre-et-Loire" },
  { slug: "gargilesse", name: "Gargilesse-Dampierre", area: "Indre" },
  { slug: "valencay", name: "Valençay", area: "Indre" },
  { slug: "perouges", name: "Pérouges", area: "Ain" },
  { slug: "trevoux", name: "Trévoux", area: "Ain" },
  { slug: "riquewihr", name: "Riquewihr", area: "Haut-Rhin" },
  { slug: "kaysersberg", name: "Kaysersberg", area: "Haut-Rhin" },
  { slug: "rouffach", name: "Rouffach", area: "Haut-Rhin" },
  { slug: "collioure", name: "Collioure", area: "Pyrénées-Orientales" },
  { slug: "ceret", name: "Céret", area: "Pyrénées-Orientales" },
  { slug: "sartene", name: "Sartène", area: "Corse-du-Sud" },
  { slug: "aubusson", name: "Aubusson", area: "Creuse" },
  { slug: "bourganeuf", name: "Bourganeuf", area: "Creuse" },
  { slug: "parthenay", name: "Parthenay", area: "Deux-Sèvres" },
  { slug: "thouars", name: "Thouars", area: "Deux-Sèvres" },
  { slug: "abondance", name: "Abondance", area: "Haute-Savoie" },
  { slug: "samoeens", name: "Samoëns", area: "Haute-Savoie" },
  { slug: "nerac", name: "Nérac", area: "Lot-et-Garonne" },
  { slug: "monflanquin", name: "Monflanquin", area: "Lot-et-Garonne" },
  { slug: "penne", name: "Penne-d'Agenais", area: "Lot-et-Garonne" },
];

export const WORLD: Town[] = [
  { slug: "kyoto", name: "Kyoto", area: "Japon" },
  { slug: "kanazawa", name: "Kanazawa", area: "Japon" },
  { slug: "oaxaca", name: "Oaxaca", area: "Mexique" },
  { slug: "guanajuato", name: "Guanajuato", area: "Mexique" },
  { slug: "cusco", name: "Cusco", area: "Pérou" },
  { slug: "valparaiso", name: "Valparaíso", area: "Chili" },
  { slug: "chefchaouen", name: "Chefchaouen", area: "Maroc" },
  { slug: "essaouira", name: "Essaouira", area: "Maroc" },
  { slug: "saint-louis-senegal", name: "Saint-Louis", area: "Sénégal" },
  { slug: "zanzibar", name: "Stone Town", area: "Tanzanie" },
  { slug: "luang-prabang", name: "Luang Prabang", area: "Laos" },
  { slug: "hoi-an", name: "Hoi An", area: "Vietnam" },
  { slug: "jaipur", name: "Jaipur", area: "Inde" },
  { slug: "udaipur", name: "Udaipur", area: "Inde" },
  { slug: "hobart", name: "Hobart", area: "Australie" },
  { slug: "quebec", name: "Québec", area: "Canada" },
  { slug: "quebec-city", name: "Lévis", area: "Canada" },
  { slug: "porto", name: "Porto", area: "Portugal" },
  { slug: "sintra", name: "Sintra", area: "Portugal" },
  { slug: "brukge", name: "Bruges", area: "Belgique" },
  { slug: "ghent", name: "Gand", area: "Belgique" },
  { slug: "lucerne", name: "Lucerne", area: "Suisse" },
  { slug: "innsbruck", name: "Innsbruck", area: "Autriche" },
  { slug: "krakow", name: "Cracovie", area: "Pologne" },
  { slug: "tallinn", name: "Tallinn", area: "Estonie" },
  { slug: "reykjavik", name: "Reykjavik", area: "Islande" },
];

export const PLACES = [...TOWNS, ...WORLD];

export const STAGES = [10, 100, 1000, 10_000, 100_000] as const;

export function nextStage(asks: number) {
  return STAGES.find((step) => asks < step) ?? null;
}

export function stageIndex(asks: number) {
  let index = 0;
  for (const step of STAGES) {
    if (asks >= step) index += 1;
  }
  return index;
}
