// Builds the framed project cards in assets/cards from the portfolio screenshots.
// Run from the repo root: node tools/make-cards.mjs <path-to-portfolio>/public/img
import path from "node:path";
import { createRequire } from "node:module";

// sharp is borrowed from another project's node_modules: SHARP_FROM=<that project>/package.json
const sharp = createRequire(process.env.SHARP_FROM ?? import.meta.url)("sharp");

const src = process.argv[2];
if (!src) throw new Error("Pass the folder that holds the portfolio screenshots");

const cards = [
  ["sokoni", "sokonikenya.netlify.app"],
  ["parknairobi", "parknairobi.netlify.app"],
  ["daktariassist", "daktariassist.onrender.com"],
  ["trainsmart", "trainsmart-fronted.vercel.app"],
  ["ticket-operations", "briandungu.github.io/work/ticket-operations"],
  ["devapex", "devapextechnologies.netlify.app"],
  ["drip", "dripkenya.netlify.app"],
  ["hotellux", "hotellux-karen.onrender.com"],
];

const W = 1200; // screenshot width
const SHOT_H = 750;
const BAR = 52;
const R = 22; // corner radius
const H = BAR + SHOT_H;

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");

for (const [name, host] of cards) {
  const frame = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
  <rect x="0.5" y="0.5" width="${W - 1}" height="${H - 1}" rx="${R}" fill="#161b22" stroke="#30363d"/>
  <circle cx="30" cy="${BAR / 2}" r="7" fill="#f85149" opacity=".85"/>
  <circle cx="54" cy="${BAR / 2}" r="7" fill="#d29922" opacity=".85"/>
  <circle cx="78" cy="${BAR / 2}" r="7" fill="#3fb950" opacity=".85"/>
  <rect x="${W / 2 - 300}" y="12" width="600" height="${BAR - 24}" rx="${(BAR - 24) / 2}" fill="#0d1117" stroke="#30363d"/>
  <g transform="translate(${W / 2 - 280}, ${BAR / 2})" fill="none" stroke="#7d8590" stroke-width="1.6">
    <rect x="0" y="-3" width="10" height="8" rx="1.5"/><path d="M2.5 -3 v-2.5 a2.5 2.5 0 0 1 5 0 v2.5"/>
  </g>
  <text x="${W / 2}" y="${BAR / 2 + 6}" text-anchor="middle" font-family="Segoe UI, Helvetica, Arial, sans-serif" font-size="17" fill="#9198a1">${esc(host)}</text>
</svg>`);

  // Screenshot with its bottom corners rounded to match the frame.
  const mask = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${W - 2}" height="${SHOT_H}">
  <path d="M0 0 H${W - 2} V${SHOT_H - R} a${R - 1} ${R - 1} 0 0 1 -${R - 1} ${R - 1} H${R - 1} a${R - 1} ${R - 1} 0 0 1 -${R - 1} -${R - 1} Z" fill="#fff"/>
</svg>`);
  const shot = await sharp(path.join(src, `${name}.webp`))
    .resize(W - 2, SHOT_H, { fit: "cover", position: "top" })
    .composite([{ input: mask, blend: "dest-in" }])
    .png()
    .toBuffer();

  const out = path.join("assets", "cards", `${name}.webp`);
  const full = await sharp(frame)
    .composite([{ input: shot, left: 1, top: BAR - 1 }])
    .png()
    .toBuffer();
  await sharp(full)
    .resize(900)
    .webp({ quality: 82, alphaQuality: 90 })
    .toFile(out);
  console.log("wrote", out);
}
