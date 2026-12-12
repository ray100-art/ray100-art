// Writes feature cards for private projects (no screenshots, no source links) into
// assets/private/<slug>-dark.svg and <slug>-light.svg. Run from the repo root:
//   node tools/make-private-cards.mjs
import { mkdirSync, writeFileSync } from "node:fs";

mkdirSync("assets/private", { recursive: true });

const W = 600, H = 470;
const SANS = "'Segoe UI', -apple-system, Helvetica, Arial, sans-serif";
const MONO = "ui-monospace, 'Cascadia Code', Consolas, Menlo, monospace";
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const themes = {
  dark: { bg: "#0d1117", panel: "#161b22", line: "#30363d", text: "#f0f6fc", muted: "#9198a1", label: "#7db3f5", pill: "#21262d", dot: "#ffffff" },
  light: { bg: "#ffffff", panel: "#f6f8fa", line: "#d1d9e0", text: "#1f2328", muted: "#59636e", label: "#0a58b8", pill: "#eef1f4", dot: "#1f2328" },
};

const projects = [
  {
    slug: "scoutbridge", accent: "#2dd4bf", eyebrow: "AI · SPORT", name: "ScoutBridge AI", status: "In progress",
    rows: [
      ["Ratings", "Each one shows its sample and links to the clips"],
      ["Users", "Players, clubs, scouts and admins"],
      ["Safeguarding", "Under-18s hidden until a guardian consents"],
      ["Quality", "Every screen tested against WCAG 2.1 AA"],
    ],
    stack: ["FastAPI", "PostgreSQL", "React", "TypeScript"],
  },
  {
    slug: "cryptobot", accent: "#f5b942", eyebrow: "MACHINE LEARNING", name: "CryptoBot", status: "In research",
    rows: [
      ["Data", "Every Binance USDT coin since 2017, delisted too"],
      ["Backtests", "Next-candle fills, fees and slippage"],
      ["Validation", "Walk-forward plus an unseen holdout"],
      ["Risk", "Hard limits enforced outside any model"],
    ],
    stack: ["Python", "pandas", "LightGBM"],
  },
  {
    slug: "school-records", accent: "#a78bfa", eyebrow: "DESKTOP APP", name: "School Records", status: "Complete",
    rows: [
      ["Records", "Students, staff, attendance and marks"],
      ["Reports", "Report cards for every learner"],
      ["Fees", "Invoices and payments, upgraded in one transaction"],
      ["Access", "Separate admin and teacher logins"],
    ],
    stack: ["Java 21", "JavaFX", "PostgreSQL"],
  },
];

function card(p, t) {
  const rowY = (i) => 170 + i * 62;
  let px = 32;
  const pills = p.stack.map((s) => {
    const w = Math.round(s.length * 8.4 + 28);
    const out = `<rect x="${px}" y="${H - 64}" width="${w}" height="32" rx="16" fill="${t.pill}" stroke="${t.line}"/>
    <text x="${px + w / 2}" y="${H - 43}" text-anchor="middle" font-family="${SANS}" font-size="14" font-weight="600" fill="${t.text}">${esc(s)}</text>`;
    px += w + 8;
    return out;
  }).join("");
  const sw = Math.round(p.status.length * 7.6 + 38);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(p.name)}: ${esc(p.rows.map((r) => r.join(" ")).join("; "))}">
  <style>
    .pulse { animation: pulse 2.4s ease-in-out infinite; transform-origin: center; transform-box: fill-box; }
    .glow { animation: drift 9s ease-in-out infinite alternate; }
    @keyframes pulse { 0%,100% { opacity: 1 } 50% { opacity: .35 } }
    @keyframes drift { from { transform: translate(0,0) } to { transform: translate(-40px,30px) } }
    @media (prefers-reduced-motion: reduce) { .pulse, .glow { animation: none } }
  </style>
  <defs>
    <radialGradient id="g-${p.slug}"><stop offset="0" stop-color="${p.accent}" stop-opacity=".22"/><stop offset="1" stop-color="${p.accent}" stop-opacity="0"/></radialGradient>
    <clipPath id="c-${p.slug}"><rect width="${W}" height="${H}" rx="18"/></clipPath>
  </defs>
  <g clip-path="url(#c-${p.slug})">
    <rect width="${W}" height="${H}" fill="${t.panel}"/>
    <circle class="glow" cx="${W - 60}" cy="40" r="240" fill="url(#g-${p.slug})"/>
    <rect width="${W}" height="5" fill="${p.accent}"/>
  </g>
  <rect x=".5" y=".5" width="${W - 1}" height="${H - 1}" rx="18" fill="none" stroke="${t.line}"/>
  <text x="32" y="52" font-family="${MONO}" font-size="13" letter-spacing="2.5" fill="${t.label}">${esc(p.eyebrow)}</text>
  <rect x="${W - 32 - sw}" y="32" width="${sw}" height="28" rx="14" fill="${t.bg}" stroke="${t.line}"/>
  <circle class="pulse" cx="${W - 32 - sw + 16}" cy="46" r="4.5" fill="${p.accent}"/>
  <text x="${W - 32 - sw + 27}" y="51" font-family="${SANS}" font-size="13" font-weight="600" fill="${t.text}">${esc(p.status)}</text>
  <text x="31" y="106" font-family="${SANS}" font-size="34" font-weight="700" fill="${t.text}">${esc(p.name)}</text>
  ${p.rows.map(([k, v], i) => `<line x1="32" x2="${W - 32}" y1="${rowY(i) - 30}" y2="${rowY(i) - 30}" stroke="${t.line}"/>
  <text x="32" y="${rowY(i) - 6}" font-family="${SANS}" font-size="13" fill="${t.muted}">${esc(k)}</text>
  <text x="32" y="${rowY(i) + 15}" font-family="${SANS}" font-size="16.5" font-weight="600" fill="${t.text}">${esc(v)}</text>`).join("\n  ")}
  ${pills}
</svg>
`;
}

for (const p of projects) {
  for (const [name, t] of Object.entries(themes)) {
    writeFileSync(`assets/private/${p.slug}-${name}.svg`, card(p, t));
  }
  console.log("wrote", p.slug);
}
