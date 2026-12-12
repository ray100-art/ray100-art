// Builds assets/header-dark.svg and assets/header-light.svg: an animated profile banner.
// Plain SVG + CSS, no scripts, so GitHub renders it as an image. Run: node tools/make-header.mjs
import { writeFileSync } from "node:fs";

const W = 1280;
const H = 440;
const SANS = `'Segoe UI', -apple-system, BlinkMacSystemFont, 'Helvetica Neue', Arial, sans-serif`;
const MONO = `ui-monospace, SFMono-Regular, 'Cascadia Code', Consolas, 'Liberation Mono', monospace`;

const themes = {
  dark: {
    bg: "#0d1117", bg2: "#111827", ink: "#f0f6fc", muted: "#9198a1", accent: "#7db3f5",
    pillBg: "#161b22", pillLine: "#30363d", dot: "#ffffff", dotOp: 0.06, glowA: 0.22, glowB: 0.14,
    termLine: "#30363d", frame: "#30363d",
  },
  light: {
    bg: "#ffffff", bg2: "#f6f8fa", ink: "#1f2328", muted: "#59636e", accent: "#0a58b8",
    pillBg: "#f6f8fa", pillLine: "#d0d7de", dot: "#1f2328", dotOp: 0.06, glowA: 0.12, glowB: 0.10,
    termLine: "#1f2328", frame: "#d0d7de",
  },
};

// The terminal: one command, then every live project "shipping".
const command = "./ship --live";
const projects = [
  ["sokoni", "android + web store"],
  ["parknairobi", "payments · real-time"],
  ["daktariassist", "ai · healthcare"],
  ["trainsmart", "health systems"],
  ["ticket-ops", "automation · n8n"],
  ["orchestrator", "ai agents · android"],
  ["devapex", "next.js · webgl"],
  ["drip", "e-commerce · m-pesa"],
  ["hotellux", "bookings"],
];
const pills = ["AI & LLMs", "Full-stack", "Mobile", "Automation", "M-Pesa payments"];

const CYCLE = 14; // seconds
const pct = (s) => ((s / CYCLE) * 100).toFixed(2);
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function build(t) {
  const TX = 704, TY = 40, TW = 512, TH = 360, BAR = 38, LH = 25.5, FS = 15;
  const lineY = (i) => TY + BAR + 30 + i * LH;
  const typeStart = 0.4, typeEnd = 1.5, first = 1.9, step = 0.32;
  const summaryAt = first + projects.length * step + 0.3;
  const hold = CYCLE - 1.2, gone = CYCLE - 0.7;

  const css = [];
  const reveal = (cls, at) =>
    css.push(`.${cls}{animation:${cls} ${CYCLE}s infinite}
@keyframes ${cls}{0%,${pct(at)}%{opacity:0;transform:translateY(5px)}${pct(at + 0.25)}%{opacity:1;transform:none}${pct(hold)}%{opacity:1;transform:none}${pct(gone)}%,100%{opacity:0;transform:none}}`);

  // Command typing: a block in the terminal colour slides off the text in steps.
  const cmdW = command.length * 9.1 + 4;
  css.push(`.cover{animation:cover ${CYCLE}s infinite}
@keyframes cover{0%,${pct(typeStart)}%{transform:translateX(0);animation-timing-function:steps(${command.length},end)}${pct(typeEnd)}%{transform:translateX(${cmdW}px)}${pct(gone)}%{transform:translateX(${cmdW}px)}${pct(gone + 0.05)}%,100%{transform:translateX(0)}}`);
  css.push(`.cmd{animation:cmd ${CYCLE}s infinite}@keyframes cmd{0%,${pct(hold)}%{opacity:1}${pct(gone)}%,100%{opacity:0}}`);
  projects.forEach((_, i) => reveal(`l${i}`, first + i * step));
  reveal("sum", summaryAt);
  css.push(`.cursor{animation:blink 1.1s steps(1,end) infinite}@keyframes blink{50%{opacity:0}}`);
  css.push(`.pulse{animation:pulse 2.4s ease-out infinite;transform-origin:center;transform-box:fill-box}@keyframes pulse{0%{opacity:.55;transform:scale(1)}80%,100%{opacity:0;transform:scale(2.6)}}`);
  css.push(`.glow{animation:drift 18s ease-in-out infinite alternate}@keyframes drift{to{transform:translate(40px,18px)}}`);
  css.push(`@media (prefers-reduced-motion:reduce){*{animation:none!important}.cover{display:none}}`);

  // Left column: pills laid out by an approximate text width.
  let px = 64;
  const pillSvg = pills
    .map((p) => {
      const w = Math.round(p.length * 8.6 + 30);
      const s = `<rect x="${px}" y="300" width="${w}" height="34" rx="17" fill="${t.pillBg}" stroke="${t.pillLine}"/>
    <text x="${px + w / 2}" y="322" text-anchor="middle" font-family="${SANS}" font-size="15" font-weight="600" fill="${t.ink}">${esc(p)}</text>`;
      px += w + 10;
      return s;
    })
    .join("\n    ");

  const lines = projects
    .map(
      ([name, tag], i) => `<g class="l${i}">
      <text x="${TX + 26}" y="${lineY(i + 1)}" font-family="${MONO}" font-size="${FS}" fill="#3fb950">✓</text>
      <text x="${TX + 50}" y="${lineY(i + 1)}" font-family="${MONO}" font-size="${FS}" fill="#e6edf3">${esc(name)}</text>
      <text x="${TX + 210}" y="${lineY(i + 1)}" font-family="${MONO}" font-size="${FS}" fill="#7d8590">${esc(tag)}</text>
      <text x="${TX + TW - 26}" y="${lineY(i + 1)}" text-anchor="end" font-family="${MONO}" font-size="13" fill="#3fb950">live</text>
    </g>`,
    )
    .join("\n    ");
  const sumY = lineY(projects.length + 1) + 6;

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-labelledby="title desc">
  <title id="title">Brian Ndung’u, software engineer in Nairobi, Kenya</title>
  <desc id="desc">Builds AI products, full-stack platforms and mobile apps. A terminal lists his live projects: Sokoni, ParkNairobi, DaktariAssist, TrainSMART, Ticket Operations, Orchestrator, DevApex, DRIP and HotelLux.</desc>
  <style>${css.join("\n")}</style>
  <defs>
    <clipPath id="card"><rect width="${W}" height="${H}" rx="24"/></clipPath>
    <pattern id="dots" width="22" height="22" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.2" fill="${t.dot}" opacity="${t.dotOp}"/></pattern>
    <radialGradient id="ga"><stop offset="0" stop-color="#2f81f7" stop-opacity="${t.glowA}"/><stop offset="1" stop-color="#2f81f7" stop-opacity="0"/></radialGradient>
    <radialGradient id="gb"><stop offset="0" stop-color="#2dd4bf" stop-opacity="${t.glowB}"/><stop offset="1" stop-color="#2dd4bf" stop-opacity="0"/></radialGradient>
    <linearGradient id="bgg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${t.bg}"/><stop offset="1" stop-color="${t.bg2}"/></linearGradient>
    <filter id="shadow" x="-10%" y="-10%" width="120%" height="130%"><feDropShadow dx="0" dy="14" stdDeviation="18" flood-color="#010409" flood-opacity=".35"/></filter>
  </defs>
  <g clip-path="url(#card)">
    <rect width="${W}" height="${H}" fill="url(#bgg)"/>
    <rect width="${W}" height="${H}" fill="url(#dots)"/>
    <circle class="glow" cx="180" cy="90" r="420" fill="url(#ga)"/>
    <circle class="glow" cx="1120" cy="420" r="380" fill="url(#gb)"/>
  </g>
  <rect x=".5" y=".5" width="${W - 1}" height="${H - 1}" rx="24" fill="none" stroke="${t.frame}"/>

  <g>
    <text x="64" y="118" font-family="${MONO}" font-size="15" letter-spacing="3" fill="${t.accent}">SOFTWARE ENGINEER · NAIROBI, KENYA</text>
    <text x="62" y="196" font-family="${SANS}" font-size="70" font-weight="700" letter-spacing="-1.5" fill="${t.ink}">Brian Ndung’u</text>
    <text x="64" y="242" font-family="${SANS}" font-size="22" fill="${t.muted}">I build AI products, full-stack platforms and mobile apps,</text>
    <text x="64" y="274" font-family="${SANS}" font-size="22" fill="${t.muted}">and take them all the way to production.</text>
    ${pillSvg}
    <circle class="pulse" cx="72" cy="380" r="6" fill="#3fb950"/>
    <circle cx="72" cy="380" r="5" fill="#3fb950"/>
    <text x="88" y="385" font-family="${SANS}" font-size="16" fill="${t.muted}">Open to software engineering roles and freelance builds</text>
  </g>

  <rect x="${TX + 8}" y="${TY + 8}" width="${TW - 16}" height="${TH - 8}" rx="14" fill="#010409" filter="url(#shadow)"/>
  <rect x="${TX}" y="${TY}" width="${TW}" height="${TH}" rx="14" fill="#0d1117" stroke="#30363d"/>
  <path d="M${TX + 14} ${TY + 0.5} H${TX + TW - 14} a13.5 13.5 0 0 1 13.5 13.5 V${TY + BAR} H${TX + 0.5} V${TY + 14} a13.5 13.5 0 0 1 13.5 -13.5 Z" fill="#161b22"/>
  <line x1="${TX}" y1="${TY + BAR}" x2="${TX + TW}" y2="${TY + BAR}" stroke="#30363d"/>
  <circle cx="${TX + 22}" cy="${TY + BAR / 2}" r="6" fill="#f85149" opacity=".85"/>
  <circle cx="${TX + 42}" cy="${TY + BAR / 2}" r="6" fill="#d29922" opacity=".85"/>
  <circle cx="${TX + 62}" cy="${TY + BAR / 2}" r="6" fill="#3fb950" opacity=".85"/>
  <text x="${TX + TW / 2}" y="${TY + BAR / 2 + 5}" text-anchor="middle" font-family="${MONO}" font-size="13" fill="#7d8590">brian@nairobi: ~/projects</text>

  <g class="cmd">
    <text x="${TX + 26}" y="${lineY(0)}" font-family="${MONO}" font-size="${FS}" fill="#7db3f5">$</text>
    <text x="${TX + 46}" y="${lineY(0)}" font-family="${MONO}" font-size="${FS}" fill="#e6edf3">${esc(command)}</text>
  </g>
  <rect class="cover" x="${TX + 44}" y="${lineY(0) - 16}" width="${cmdW + 6}" height="22" fill="#0d1117"/>
  ${lines}
  <g class="sum">
    <text x="${TX + 26}" y="${sumY}" font-family="${MONO}" font-size="${FS}" fill="#7db3f5">→</text>
    <text x="${TX + 50}" y="${sumY}" font-family="${MONO}" font-size="${FS}" fill="#e6edf3">${projects.length} live · briandungu.github.io</text>
    <rect class="cursor" x="${TX + 50 + (projects.length + " live · briandungu.github.io").length * 9.05 + 6}" y="${sumY - 14}" width="9" height="18" fill="#7db3f5"/>
  </g>
</svg>
`;
}

for (const [name, t] of Object.entries(themes)) {
  writeFileSync(`assets/header-${name}.svg`, build(t));
  console.log(`wrote assets/header-${name}.svg`);
}
