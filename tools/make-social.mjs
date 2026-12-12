// Builds 1280x640 social preview images (the picture shown when a repo link is shared)
// into assets/social/. Run from the repo root:
//   SHARP_FROM=<project with sharp>/package.json node tools/make-social.mjs
import { createRequire } from "node:module";
import { mkdirSync } from "node:fs";

const sharp = createRequire(process.env.SHARP_FROM ?? import.meta.url)("sharp");
mkdirSync("assets/social", { recursive: true });

const W = 1280, H = 640;
const SANS = "Segoe UI, Helvetica, Arial, sans-serif";
const MONO = "Consolas, Menlo, monospace";
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

// repo, card image (or null for a feature panel), eyebrow, name, tagline lines, stack
const repos = [
  ["SokoniApp", "sokoni", "MOBILE · E-COMMERCE", "Sokoni", ["Shopping app for Android and the web,", "with M-Pesa checkout and an admin console"], ["React Native", "Expo", "Supabase"]],
  ["Park-Nairobi-Backend", "parknairobi", "PAYMENTS · REAL-TIME", "ParkNairobi API", ["Smart parking: live bays from sensors,", "15-minute holds and M-Pesa payments"], ["Java 21", "Spring Boot", "WebSocket"]],
  ["Park-Nairobi-Frontend", "parknairobi", "PAYMENTS · REAL-TIME", "ParkNairobi", ["Live bay map, bookings and M-Pesa", "payments for Kenyan towns"], ["JavaScript", "Leaflet", "STOMP"]],
  ["DaktariAssist", "daktariassist", "AI · HEALTHCARE", "DaktariAssist", ["A second opinion for clinicians:", "safety scores first, then an AI review"], ["Java 21", "Spring Boot", "GPT-OSS 120B"]],
  ["trainsmart-backend", "trainsmart", "HEALTH SYSTEMS", "TrainSMART API", ["Healthcare-worker training registry", "with public certificate verification"], ["Python", "FastAPI", "PostgreSQL"]],
  ["trainsmart-frontend", "trainsmart", "HEALTH SYSTEMS", "TrainSMART", ["Sessions, test scores, certificate", "approvals and public verification"], ["React 19", "TypeScript", "TanStack Query"]],
  ["n8n-ticket-operations", "ticket-operations", "AUTOMATION · N8N", "Ticket Operations", ["Five n8n workflows that run", "a support desk end to end"], ["n8n", "PostgreSQL", "PL/pgSQL"]],
  ["DevApex-Technologies", "devapex", "COMPANY WEBSITE", "DevApex Technologies", ["Software company website with motion,", "a WebGL hero and lead capture"], ["Next.js 16", "TypeScript", "WebGL"]],
  ["drip-store-backend", "drip", "E-COMMERCE", "DRIP Store API", ["Catalogue, orders and M-Pesa STK Push,", "with prices worked out on the server"], ["Java 17", "Spring Boot", "MySQL"]],
  ["drip-store-frontend", "drip", "E-COMMERCE", "DRIP Store", ["173 products, guest checkout", "and order tracking by link"], ["JavaScript", "HTML", "CSS"]],
  ["Orchestrator", null, "AI AGENTS · ANDROID", "Orchestrator", ["Claude, ChatGPT and Gemini in one app,", "with agents, MCP tools and automations"], ["Kotlin", "Compose", "FastAPI"]],
];

const panelRows = [
  ["Chat", "Claude · ChatGPT · Gemini"],
  ["Agents", "MCP tools + approvals"],
  ["Teams", "Lead + up to 10 agents"],
  ["Automations", "Schedules · webhooks"],
];

function textSvg([, card, eyebrow, name, lines, stack]) {
  let px = 72;
  const pills = stack
    .map((s) => {
      const w = Math.round(s.length * 10.5 + 34);
      const out = `<rect x="${px}" y="452" width="${w}" height="40" rx="20" fill="#161b22" stroke="#30363d"/><text x="${px + w / 2}" y="478" text-anchor="middle" font-family="${SANS}" font-size="18" font-weight="600" fill="#e6edf3">${esc(s)}</text>`;
      px += w + 10;
      return out;
    })
    .join("");
  const nameSize = Math.min(64, Math.floor(540 / (name.length * 0.58)));
  const panel = card
    ? ""
    : `<g transform="translate(700,96)">
      <rect width="500" height="448" rx="28" fill="#161b22" stroke="#30363d"/>
      <text x="36" y="62" font-family="${MONO}" font-size="16" letter-spacing="2" fill="#7db3f5">ANDROID APP · v1</text>
      ${panelRows.map(([k, v], i) => `<line x1="36" x2="464" y1="${100 + i * 84}" y2="${100 + i * 84}" stroke="#30363d"/>
      <text x="36" y="${136 + i * 84}" font-family="${SANS}" font-size="17" fill="#9198a1">${k}</text>
      <text x="36" y="${164 + i * 84}" font-family="${SANS}" font-size="22" font-weight="600" fill="#f0f6fc">${esc(v)}</text>`).join("")}
    </g>`;
  return Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
  <defs>
    <radialGradient id="a"><stop offset="0" stop-color="#2f81f7" stop-opacity=".28"/><stop offset="1" stop-color="#2f81f7" stop-opacity="0"/></radialGradient>
    <radialGradient id="b"><stop offset="0" stop-color="#2dd4bf" stop-opacity=".16"/><stop offset="1" stop-color="#2dd4bf" stop-opacity="0"/></radialGradient>
    <pattern id="d" width="24" height="24" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.3" fill="#fff" opacity=".06"/></pattern>
  </defs>
  <rect width="${W}" height="${H}" fill="#0d1117"/>
  <rect width="${W}" height="${H}" fill="url(#d)"/>
  <circle cx="160" cy="80" r="520" fill="url(#a)"/>
  <circle cx="1180" cy="640" r="460" fill="url(#b)"/>
  <text x="72" y="168" font-family="${MONO}" font-size="18" letter-spacing="3" fill="#7db3f5">${esc(eyebrow)}</text>
  <text x="70" y="250" font-family="${SANS}" font-size="${nameSize}" font-weight="700" fill="#f0f6fc">${esc(name)}</text>
  <text x="72" y="320" font-family="${SANS}" font-size="25" fill="#9198a1">${esc(lines[0])}</text>
  <text x="72" y="356" font-family="${SANS}" font-size="25" fill="#9198a1">${esc(lines[1])}</text>
  ${pills}
  <text x="72" y="580" font-family="${SANS}" font-size="20" fill="#9198a1">Brian Ndung’u · briandungu.github.io</text>
  ${panel}
</svg>`);
}

for (const r of repos) {
  const [repo, card] = r;
  const layers = [];
  if (card) {
    // Framed screenshot, bleeding off the right edge.
    const img = await sharp(`assets/cards/${card}.webp`).resize(720).png().toBuffer();
    const { height } = await sharp(img).metadata();
    layers.push({ input: img, left: 640, top: Math.round((H - height) / 2) + 10 });
  }
  const base = await sharp(textSvg(r)).png().toBuffer();
  await sharp(base).composite(layers).png({ compressionLevel: 9 }).toFile(`assets/social/${repo}.png`);
  console.log("wrote", `assets/social/${repo}.png`);
}
