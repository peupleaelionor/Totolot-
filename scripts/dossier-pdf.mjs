import { writeFileSync } from "node:fs";

const win = {
  "€": 0x80,
  "’": 0x92,
  à: 0xe0,
  ç: 0xe7,
  è: 0xe8,
  é: 0xe9,
  ê: 0xea,
  î: 0xee,
  ô: 0xf4,
  ù: 0xf9,
};

function escapePdf(text) {
  let out = "";
  for (const char of text) {
    const code = char.codePointAt(0) ?? 0x3f;
    const byte = code < 128 ? code : (win[char] ?? 0x3f);
    if (byte === 0x5c || byte === 0x28 || byte === 0x29) out += "\\";
    out += String.fromCharCode(byte);
  }
  return out;
}

function pageStream(lines) {
  let y = 780;
  const commands = ["BT"];
  for (const [size, text] of lines) {
    commands.push(`/F1 ${size} Tf`, `1 0 0 1 48 ${y} Tm`, `(${escapePdf(text)}) Tj`);
    y -= size >= 16 ? 34 : 22;
  }
  commands.push("ET");
  return commands.join("\n");
}

const pages = [
  [
    [28, "Totolot"],
    [16, "Ta ville est un trésor."],
    [14, "Offre pilote - Bordeaux"],
    [12, "490 EUR HT · 30 jours · jusqu'à 50 lots"],
    [12, "Inclus"],
    [11, "1 événement à Bordeaux."],
    [11, "Jusqu'à 50 lots choisis par le commerce."],
    [11, "10 questions sur le lieu."],
    [11, "QR code pour valider chaque lot."],
    [11, "Page joueur et espace commerçant."],
    [11, "Bilan de fin de mois, en rendez-vous."],
    [12, "Pas de date ferme. Le pilote commence à la signature."],
    [11, "Kevin Bolele, Bordeaux."],
    [11, "Jeu gratuit. Lot remis au comptoir."],
    [11, "Enfants accompagnés. Prudence dans la rue."],
  ],
  [
    [28, "Totolot"],
    [16, "Your city is the treasure."],
    [14, "Pilot offer - Bordeaux"],
    [12, "EUR 490 excl. VAT · 30 days · up to 50 prizes"],
    [12, "Included"],
    [11, "1 Bordeaux event."],
    [11, "Up to 50 prizes chosen by the shop."],
    [11, "10 questions about the place."],
    [11, "A QR code to validate each prize."],
    [11, "Player page and merchant space."],
    [11, "End-of-month review, in a meeting."],
    [12, "No fixed date. The pilot starts when you sign."],
    [11, "Kevin Bolele, Bordeaux."],
    [11, "Free to play. Prize handed over at the counter."],
    [11, "Children stay with an adult."],
  ],
];

const streams = pages.map(pageStream);
const objects = [
  "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>",
  `<< /Length ${Buffer.byteLength(streams[0], "latin1")} >>\nstream\n${streams[0]}\nendstream`,
  "<< /Type /Page /Parent 6 0 R /MediaBox [0 0 595 842] /Contents 2 0 R /Resources << /Font << /F1 1 0 R >> >> >>",
  `<< /Length ${Buffer.byteLength(streams[1], "latin1")} >>\nstream\n${streams[1]}\nendstream`,
  "<< /Type /Page /Parent 6 0 R /MediaBox [0 0 595 842] /Contents 4 0 R /Resources << /Font << /F1 1 0 R >> >> >>",
  "<< /Type /Pages /Kids [3 0 R 5 0 R] /Count 2 >>",
  "<< /Type /Catalog /Pages 6 0 R >>",
];

let pdf = "%PDF-1.4\n";
const offsets = [0];
for (let index = 0; index < objects.length; index += 1) {
  offsets.push(Buffer.byteLength(pdf, "latin1"));
  pdf += `${index + 1} 0 obj\n${objects[index]}\nendobj\n`;
}
const xref = Buffer.byteLength(pdf, "latin1");
pdf += `xref\n0 ${objects.length + 1}\n`;
pdf += "0000000000 65535 f \n";
for (let index = 1; index < offsets.length; index += 1) {
  pdf += `${String(offsets[index]).padStart(10, "0")} 00000 n \n`;
}
pdf += `trailer\n<< /Size ${objects.length + 1} /Root 7 0 R >>\nstartxref\n${xref}\n%%EOF\n`;

writeFileSync(new URL("../public/dossier-pilote.pdf", import.meta.url), pdf, "latin1");
