/**
 * Hand-built SVG illustrations used until real product photos are added.
 * Pure string functions: run at build time (static HTML) and in the browser.
 */

export type Art =
  | { kind: "cake"; sponge: string; top: string; drip?: string; band?: string; topping?: Topping; accent?: string }
  | { kind: "tiered"; sponge: string; top: string; accent: string; deco?: "stars" | "butterflies" }
  | { kind: "pinata"; shell?: string }
  | { kind: "pastry"; sponge: string; cream: string; top?: string }
  | { kind: "brownie"; nuts?: boolean }
  | { kind: "cupcake"; cream: string }
  | { kind: "jar"; sponge: string; cream: string }
  | { kind: "bento"; cream: string };

type Topping = "truffles" | "chips" | "shards" | "cherries" | "fruits" | "nuts" | "rosettes" | "crumbs" | "pista" | "photo" | "number" | "tropical" | "hero";

let seq = 0;
// Build-time and browser-rendered SVGs share a page, so their gradient ids must never collide.
const env = typeof window === "undefined" ? "s" : "k";
const uid = (k: string) => `${env}${k}${(seq++).toString(36)}`;

function shade(hex: string, amt: number): string {
  const n = parseInt(hex.slice(1), 16);
  const c = (v: number) => Math.max(0, Math.min(255, Math.round(v + amt * (amt < 0 ? v : 255 - v))));
  const r = c((n >> 16) & 255), g = c((n >> 8) & 255), b = c(n & 255);
  return "#" + ((1 << 24) | (r << 16) | (g << 8) | b).toString(16).slice(1);
}

const plate = (cx = 120, cy = 172, rx = 96) => `
  <ellipse cx="${cx}" cy="${cy + 7}" rx="${rx + 4}" ry="13" fill="#2A1512" opacity=".10"/>
  <ellipse cx="${cx}" cy="${cy + 2}" rx="${rx}" ry="14" fill="#E9E1DC"/>
  <ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="13" fill="#FFFFFF"/>`;

function toppings(t: Topping | undefined, accent = "#E23D6D"): string {
  const xs = [70, 92, 120, 148, 170];
  switch (t) {
    case "truffles":
      return xs.map((x, i) => `<circle cx="${x}" cy="${84 - (i % 2) * 3}" r="8" fill="#2B120C"/><circle cx="${x - 3}" cy="${81 - (i % 2) * 3}" r="2.4" fill="#fff" opacity=".35"/>`).join("") +
        `<path d="M112 64 l8 -14 l8 14z" fill="#5B2C1E"/><path d="M116 62 l4 -8 l4 8z" fill="#7B3F2A"/>`;
    case "chips":
      return Array.from({ length: 14 }, (_, i) => `<path d="M${62 + i * 9} ${86 - ((i * 7) % 6)} l3 -5 l3 5z" fill="#3A1A12"/>`).join("") +
        `<circle cx="120" cy="80" r="9" fill="#E23D6D"/><circle cx="117" cy="77" r="2.5" fill="#fff" opacity=".5"/>`;
    case "shards":
      return `<path d="M84 84 l10 -30 l10 30z" fill="#2B120C"/><path d="M108 82 l14 -38 l10 38z" fill="#4A2318"/><path d="M136 84 l9 -26 l11 26z" fill="#2B120C"/><path d="M156 86 l6 -16 l8 16z" fill="#6B3423"/>` +
        xs.map((x) => `<circle cx="${x}" cy="88" r="5" fill="#E0B07A"/>`).join("");
    case "cherries":
      return xs.map((x, i) => `<ellipse cx="${x}" cy="82" rx="10" ry="7" fill="#fff"/><path d="M${x} 72 q4 -10 10 -12" stroke="#4E6B2A" stroke-width="2" fill="none"/><circle cx="${x}" cy="73" r="6.5" fill="#C8102E"/><circle cx="${x - 2}" cy="71" r="2" fill="#fff" opacity=".6"/>`).join("") +
        Array.from({ length: 10 }, (_, i) => `<rect x="${66 + i * 11}" y="${88 + (i % 2) * 2}" width="5" height="2" rx="1" fill="#4A2318" transform="rotate(${i * 23} ${68 + i * 11} ${89})"/>`).join("");
    case "fruits":
      return `<circle cx="78" cy="82" r="10" fill="#8BC34A"/><circle cx="78" cy="82" r="7" fill="#C5E1A5"/><circle cx="78" cy="82" r="2" fill="#F1F8E9"/>` +
        `<path d="M100 88 q-6 -16 8 -20 q14 4 8 20z" fill="#E53950"/><path d="M104 69 l4 -4 l4 4" stroke="#4E8B2A" stroke-width="2.5" fill="none"/>` +
        `<circle cx="128" cy="80" r="9" fill="#FFB300"/><circle cx="128" cy="80" r="6" fill="#FFD54F"/>` +
        `<circle cx="146" cy="86" r="5" fill="#3F51B5"/><circle cx="154" cy="82" r="5" fill="#3949AB"/><circle cx="150" cy="78" r="4" fill="#5C6BC0"/>` +
        `<path d="M162 88 q-5 -14 7 -17 q12 3 7 17z" fill="#E53950"/>`;
    case "nuts":
      return Array.from({ length: 16 }, (_, i) => `<rect x="${60 + i * 7.5}" y="${84 + ((i * 5) % 7)}" width="6" height="4" rx="1.5" fill="${i % 2 ? "#D9902B" : "#B86F1A"}" transform="rotate(${(i * 37) % 60} ${63 + i * 7.5} 86)"/>`).join("") +
        xs.slice(1, 4).map((x) => `<path d="M${x - 8} 84 q8 -16 16 0z" fill="#FFF3DA"/><circle cx="${x}" cy="76" r="3" fill="#D9902B"/>`).join("");
    case "rosettes":
      return xs.map((x) => `<circle cx="${x}" cy="82" r="9" fill="#FFF7F2"/><circle cx="${x}" cy="82" r="5.5" fill="#F3E3DC"/><circle cx="${x}" cy="82" r="2.5" fill="#FFF7F2"/>`).join("") +
        `<path d="M108 74 l12 -18 l12 18z" fill="${accent}"/>`;
    case "crumbs":
      return Array.from({ length: 22 }, (_, i) => `<circle cx="${58 + ((i * 37) % 124)}" cy="${80 + ((i * 13) % 12)}" r="${1.8 + (i % 3)}" fill="#B4233C"/>`).join("") +
        `<circle cx="120" cy="76" r="9" fill="#FFF7F2"/><circle cx="120" cy="74" r="5" fill="#C8102E"/>`;
    case "pista":
      return Array.from({ length: 18 }, (_, i) => `<ellipse cx="${58 + ((i * 29) % 124)}" cy="${80 + ((i * 11) % 12)}" rx="3.4" ry="2" fill="${i % 3 ? "#7CB342" : "#C5E1A5"}" transform="rotate(${i * 31} ${58 + ((i * 29) % 124)} ${80 + ((i * 11) % 12)})"/>`).join("") +
        `<circle cx="96" cy="82" r="6" fill="#F2C14E" opacity=".9"/><circle cx="144" cy="82" r="6" fill="#F2C14E" opacity=".9"/>`;
    case "photo":
      return `<g transform="translate(96 68) skewX(-8)"><rect width="52" height="22" rx="3" fill="#fff" stroke="#F4A6B6" stroke-width="2"/><rect x="3" y="3" width="46" height="16" rx="2" fill="#BDE3F5"/><circle cx="14" cy="10" r="4" fill="#FFC94A"/><path d="M3 19 l14 -8 l10 6 l8 -4 l14 6z" fill="#7CB342"/></g>` +
        `<path d="M78 84 c-6 -8 4 -12 6 -4 c2 -8 12 -4 6 4 l-6 6z" fill="#E23D6D"/><path d="M162 84 c-6 -8 4 -12 6 -4 c2 -8 12 -4 6 4 l-6 6z" fill="#E23D6D"/>`;
    case "number":
      return `<line x1="108" y1="86" x2="108" y2="66" stroke="#C9A227" stroke-width="2"/><line x1="134" y1="86" x2="134" y2="66" stroke="#C9A227" stroke-width="2"/>` +
        `<text x="121" y="64" text-anchor="middle" font-family="Plus Jakarta Sans Variable, Arial Black, sans-serif" font-weight="800" font-size="34" fill="#FFC94A" stroke="#C9A227" stroke-width="1.5">21</text>` +
        `<circle cx="78" cy="84" r="7" fill="#F7A8BE"/><circle cx="162" cy="84" r="7" fill="#9ED8F0"/>`;
    case "tropical":
      return [74, 100, 126, 152].map((x, i) => i % 2
        ? `<path d="M${x - 9} 86 q9 -20 18 0z" fill="#FFB020"/><path d="M${x - 5} 84 q5 -11 10 0" fill="#FFD166"/>`
        : `<path d="M${x - 10} 88 l10 -16 l10 16z" fill="#F9C74F"/><path d="M${x - 4} 74 l4 -10 l4 10" fill="#5FA830"/>`).join("") +
        `<circle cx="172" cy="84" r="6" fill="#fff"/><circle cx="172" cy="84" r="3.5" fill="#C8102E"/>`;
    case "hero":
      return `<g transform="translate(120 70)"><path d="M-22 -14 h44 v14 c0 14 -12 22 -22 26 c-10 -4 -22 -12 -22 -26z" fill="#1E5AA8" stroke="#FFC94A" stroke-width="3"/><path d="M0 -6 l4 8 l9 1 l-7 6 l2 9 l-8 -5 l-8 5 l2 -9 l-7 -6 l9 -1z" fill="#FFC94A"/></g>` +
        `<circle cx="74" cy="86" r="6" fill="#E23D6D"/><circle cx="166" cy="86" r="6" fill="#E23D6D"/>`;
    default:
      return "";
  }
}

export function cakeSVG(a: Extract<Art, { kind: "cake" }>, key = "c"): string {
  const g = uid(key);
  const side = a.band ?? a.sponge;
  return `<svg viewBox="0 0 240 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true" class="illus">
  <defs>
    <linearGradient id="${g}s" x1="0" x2="1"><stop offset="0" stop-color="${shade(side, -0.18)}"/><stop offset=".35" stop-color="${shade(side, 0.08)}"/><stop offset=".75" stop-color="${side}"/><stop offset="1" stop-color="${shade(side, -0.25)}"/></linearGradient>
  </defs>
  ${plate()}
  <path d="M40 92 v74 a80 12 0 0 0 160 0 v-74z" fill="url(#${g}s)"/>
  ${a.band && a.band !== a.sponge ? `<path d="M40 150 v16 a80 12 0 0 0 160 0 v-16 a80 12 0 0 1 -160 0z" fill="${shade(a.band, -0.1)}" opacity=".9"/>` : ""}
  <path d="M40 160 a80 12 0 0 0 160 0" stroke="#fff" stroke-width="5" stroke-dasharray="1 9" stroke-linecap="round" fill="none" opacity=".9"/>
  <ellipse cx="120" cy="92" rx="80" ry="14" fill="${a.drip ?? a.top}"/>
  ${a.drip ? [[48, 14], [62, 24], [78, 12], [94, 28], [112, 16], [130, 26], [148, 12], [164, 22], [180, 16], [192, 10]]
        .map(([x, l]) => `<rect x="${x - 5}" y="92" width="10" height="${l + Math.sin(x) * 2 + 8}" rx="5" fill="${a.drip}"/>`).join("") +
        `<path d="M40 92 a80 14 0 0 0 160 0 v8 a80 14 0 0 1 -160 0z" fill="${a.drip}"/>` : ""}
  <ellipse cx="114" cy="88" rx="58" ry="7" fill="#fff" opacity="${a.drip ? ".14" : ".55"}"/>
  ${toppings(a.topping, a.accent)}
</svg>`;
}

export function tieredSVG(a: Extract<Art, { kind: "tiered" }>, key = "t"): string {
  const g = uid(key);
  return `<svg viewBox="0 0 240 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true" class="illus">
  <defs><linearGradient id="${g}" x1="0" x2="1"><stop offset="0" stop-color="${shade(a.sponge, -0.15)}"/><stop offset=".4" stop-color="${shade(a.sponge, 0.15)}"/><stop offset="1" stop-color="${shade(a.sponge, -0.2)}"/></linearGradient></defs>
  ${plate()}
  <path d="M48 118 v48 a72 11 0 0 0 144 0 v-48z" fill="url(#${g})"/>
  <ellipse cx="120" cy="118" rx="72" ry="11" fill="${a.top}"/>
  ${[60, 84, 108, 132, 156, 180].map((x) => `<circle cx="${x}" cy="${146 + Math.abs(120 - x) * 0.05}" r="5" fill="#fff" opacity=".9"/>`).join("")}
  <path d="M72 70 v46 a48 8 0 0 0 96 0 v-46z" fill="${shade(a.accent, 0.35)}"/>
  <ellipse cx="120" cy="70" rx="48" ry="8" fill="${a.top}"/>
  ${a.deco === "butterflies"
    ? [[86, 94], [120, 100], [154, 94], [104, 140], [140, 144]].map(([x, y], i) => `<g transform="translate(${x} ${y}) rotate(${i % 2 ? 12 : -12})"><ellipse cx="-5" cy="-3" rx="6" ry="8" fill="${i % 2 ? "#B57EDC" : "#F49AC1"}"/><ellipse cx="5" cy="-3" rx="6" ry="8" fill="${i % 2 ? "#CDA2EC" : "#F7B6D2"}"/><ellipse cx="-4" cy="5" rx="4" ry="4" fill="${i % 2 ? "#B57EDC" : "#F49AC1"}"/><ellipse cx="4" cy="5" rx="4" ry="4" fill="${i % 2 ? "#CDA2EC" : "#F7B6D2"}"/><rect x="-1" y="-8" width="2" height="16" rx="1" fill="#5B3A29"/></g>`).join("") +
      `<path d="M106 66 l4 -14 l5 8 l5 -12 l5 12 l5 -8 l4 14z" fill="#E5B94E" stroke="#C9A227" stroke-width="1.5"/><circle cx="120" cy="56" r="2.5" fill="#E23D6D"/>`
    : [82, 101, 120, 139, 158].map((x, i) => `<path d="M${x} ${96 - (i % 2) * 2} l3 6 l7 1 l-5 5 l1 7 l-6 -3 l-6 3 l1 -7 l-5 -5 l7 -1z" fill="${i % 2 ? "#E23D6D" : "#fff"}"/>`).join("") +
      `<line x1="120" y1="68" x2="120" y2="40" stroke="#C9A227" stroke-width="2"/><path d="M120 26 l5 10 l11 1 l-8 7 l2 11 l-10 -5 l-10 5 l2 -11 l-8 -7 l11 -1z" fill="${a.accent}"/>`}
  <path d="M60 116 a60 9 0 0 0 120 0" stroke="${shade(a.sponge, -0.25)}" stroke-width="3" fill="none" stroke-dasharray="2 7" stroke-linecap="round"/>
</svg>`;
}

export function brownieSVG(a: Extract<Art, { kind: "brownie" }>, key = "b"): string {
  const piece = (x: number, y: number, s = 1) => `
    <g transform="translate(${x} ${y}) scale(${s})">
      <path d="M0 18 l36 -14 l40 12 l-36 16z" fill="#6B3423"/>
      <path d="M0 18 l40 14 v26 l-40 -14z" fill="#3A1A12"/>
      <path d="M40 32 l36 -16 v26 l-36 16z" fill="#2B120C"/>
      <path d="M10 17 q10 -3 16 2 M30 10 q8 4 18 1 M46 18 q6 3 14 0" stroke="#8A4A33" stroke-width="2" fill="none" stroke-linecap="round"/>
      ${a.nuts ? `<ellipse cx="24" cy="14" rx="5" ry="3" fill="#D9A066"/><ellipse cx="52" cy="17" rx="5" ry="3" fill="#C98A4B"/>` : `<circle cx="22" cy="15" r="2" fill="#E9C9A4"/><circle cx="50" cy="16" r="2" fill="#E9C9A4"/>`}
    </g>`;
  uid(key);
  return `<svg viewBox="0 0 240 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true" class="illus">
  ${plate(120, 172, 100)}
  ${piece(38, 110)}${piece(126, 110)}${piece(80, 74, 1.05)}
  <path d="M70 70 q6 -12 0 -22 M120 60 q6 -12 0 -22 M170 70 q6 -12 0 -22" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".8"/>
</svg>`;
}

export function cupcakeSVG(a: Extract<Art, { kind: "cupcake" }>, key = "u"): string {
  const one = (x: number, y: number, cream: string, s = 1) => `
    <g transform="translate(${x} ${y}) scale(${s})">
      <path d="M8 44 h52 l-7 40 h-38z" fill="#F4C9D4"/>
      ${[16, 26, 36, 46].map((v) => `<path d="M${v} 44 l-2 40" stroke="#E7A7B8" stroke-width="3"/>`).join("")}
      <ellipse cx="34" cy="44" rx="30" ry="9" fill="${shade(cream, -0.1)}"/>
      <ellipse cx="34" cy="34" rx="25" ry="12" fill="${cream}"/>
      <ellipse cx="34" cy="22" rx="17" ry="10" fill="${shade(cream, 0.15)}"/>
      <path d="M34 4 q10 8 0 14 q-10 -6 0 -14z" fill="${shade(cream, 0.3)}"/>
      <circle cx="34" cy="2" r="6" fill="#C8102E"/><circle cx="32" cy="0" r="2" fill="#fff" opacity=".6"/>
      ${[[18, 30, "#FFC94A"], [46, 28, "#9ED8F0"], [26, 40, "#7CB342"], [42, 40, "#fff"]].map(([px, py, c]) => `<rect x="${px}" y="${py}" width="6" height="2.4" rx="1.2" fill="${c}" transform="rotate(35 ${px} ${py})"/>`).join("")}
    </g>`;
  uid(key);
  return `<svg viewBox="0 0 240 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true" class="illus">
  ${plate(120, 172, 100)}
  ${one(28, 84, "#FFF4E6", 0.95)}${one(140, 84, "#7A3B26", 0.95)}${one(80, 60, a.cream, 1.15)}
</svg>`;
}

export function jarSVG(a: Extract<Art, { kind: "jar" }>, key = "j"): string {
  const g = uid(key);
  const jar = (x: number, s: number, sponge: string, cream: string) => `
    <g transform="translate(${x} ${172 - 120 * s}) scale(${s})">
      <rect x="0" y="16" width="70" height="104" rx="14" fill="#E9F3F6" opacity=".55"/>
      <clipPath id="${g}${x}"><rect x="4" y="20" width="62" height="96" rx="11"/></clipPath>
      <g clip-path="url(#${g}${x})">
        <rect x="0" y="92" width="70" height="30" fill="${sponge}"/>
        <path d="M0 92 q9 -6 18 0 t18 0 t18 0 t18 0 v-18 h-72z" fill="${cream}"/>
        <rect x="0" y="52" width="70" height="22" fill="${sponge}"/>
        <path d="M0 52 q9 -6 18 0 t18 0 t18 0 t18 0 v-26 h-72z" fill="${cream}"/>
      </g>
      <rect x="0" y="16" width="70" height="104" rx="14" fill="none" stroke="#C9DDE3" stroke-width="3"/>
      <rect x="10" y="26" width="6" height="70" rx="3" fill="#fff" opacity=".6"/>
      <rect x="-3" y="6" width="76" height="14" rx="5" fill="#C9A227"/>
      <circle cx="35" cy="32" r="7" fill="#C8102E"/>
    </g>`;
  return `<svg viewBox="0 0 240 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true" class="illus">
  ${plate(120, 172, 96)}
  ${jar(40, 0.82, a.sponge, a.cream)}${jar(128, 0.82, "#B4233C", "#FFF7F2")}${jar(84, 1, a.sponge, a.cream)}
</svg>`;
}

export function bentoSVG(a: Extract<Art, { kind: "bento" }>, key = "o"): string {
  uid(key);
  return `<svg viewBox="0 0 240 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true" class="illus">
  <ellipse cx="120" cy="180" rx="96" ry="10" fill="#2A1512" opacity=".1"/>
  <path d="M44 40 h152 l-8 66 h-136z" fill="#E9D3B4"/><path d="M52 48 h136 l-6 54 h-124z" fill="#F3E2C8"/>
  <path d="M32 106 h176 l-12 70 h-152z" fill="#D9BC93"/><path d="M32 106 h176 v8 h-176z" fill="#C9A77A"/>
  <path d="M62 116 v40 a58 10 0 0 0 116 0 v-40z" fill="${shade(a.cream, -0.08)}"/>
  <ellipse cx="120" cy="116" rx="58" ry="10" fill="${a.cream}"/>
  ${Array.from({ length: 12 }, (_, i) => `<circle cx="${66 + i * 9.8}" cy="${120 + Math.sin((i / 11) * Math.PI) * 9}" r="4" fill="#fff"/>`).join("")}
  <text x="120" y="117" text-anchor="middle" font-family="Plus Jakarta Sans Variable, Arial, sans-serif" font-weight="700" font-size="11" fill="#B4233C">yay you!</text>
  <path d="M96 66 c-8 -10 6 -16 8 -6 c2 -10 16 -4 8 6 l-8 8z" fill="#E23D6D"/>
  <path d="M136 70 l3 6 l7 1 l-5 5 l1 7 l-6 -3 l-6 3 l1 -7 l-5 -5 l7 -1z" fill="#FFC94A"/>
</svg>`;
}

export function pinataSVG(a: Extract<Art, { kind: "pinata" }>, key = "h"): string {
  uid(key);
  const base = a.shell ?? "#4A2318";
  const c = (n: number) => shade(base, n);
  const O = [120, 100];
  const rim = [[120, 166], [70, 122], [56, 92], [64, 64], [88, 50], [112, 56], [120, 70], [128, 56], [152, 50], [176, 64], [184, 92], [170, 122]];
  const tones = [-0.25, 0.1, -0.05, 0.25, 0.05, -0.15, 0.2, -0.1, 0.15, -0.2, 0.0, 0.3];
  const facets = rim.map((pt, i) => {
    const n = rim[(i + 1) % rim.length];
    return `<path d="M${O[0]} ${O[1]} L${pt[0]} ${pt[1]} L${n[0]} ${n[1]}z" fill="${c(tones[i])}" stroke="${c(-0.35)}" stroke-width=".6"/>`;
  }).join("");
  return `<svg viewBox="0 0 240 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true" class="illus">
  ${plate(120, 174, 92)}
  <ellipse cx="120" cy="170" rx="62" ry="8" fill="${c(-0.4)}" opacity=".35"/>
  ${facets}
  <path d="M84 70 l14 -8 M150 64 l12 6" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".45"/>
  ${[[92, 98, "#E5B94E"], [140, 88, "#fff"], [110, 126, "#E23D6D"], [150, 116, "#E5B94E"], [80, 84, "#fff"]].map(([x, y, f]) => `<circle cx="${x}" cy="${y}" r="2.6" fill="${f}"/>`).join("")}
  <g transform="rotate(-28 196 140)">
    <rect x="190" y="104" width="7" height="66" rx="3" fill="#C98B4A"/>
    <rect x="178" y="92" width="32" height="18" rx="5" fill="#A8692F"/><rect x="178" y="92" width="32" height="6" rx="3" fill="#C98B4A"/>
  </g>
  <g transform="translate(34 150)"><path d="M0 14 l10 -14 l10 14z" fill="#E23D6D"/><path d="M14 18 l6 -8 l6 8z" fill="#E5B94E"/></g>
</svg>`;
}

export function pastrySVG(a: Extract<Art, { kind: "pastry" }>, key = "y"): string {
  uid(key);
  const slice = (x: number, y: number, s: number) => `
    <g transform="translate(${x} ${y}) scale(${s})">
      <path d="M0 40 L70 18 L86 40 L16 62z" fill="${a.top ?? a.cream}"/>
      <path d="M16 62 L86 40 V82 L16 104z" fill="${shade(a.sponge, -0.05)}"/>
      <path d="M16 74 L86 52 V58 L16 80z M16 90 L86 68 V74 L16 96z" fill="${a.cream}"/>
      <path d="M0 40 L16 62 V104 L0 82z" fill="${shade(a.sponge, -0.25)}"/>
      <path d="M0 52 L16 74 V80 L0 58z M0 68 L16 90 V96 L0 74z" fill="${shade(a.cream, -0.12)}"/>
      <circle cx="48" cy="34" r="7" fill="#C8102E"/><circle cx="46" cy="32" r="2" fill="#fff" opacity=".6"/>
      <path d="M28 38 q6 -6 12 0 M58 30 q6 -6 12 0" stroke="${shade(a.sponge, -0.2)}" stroke-width="3" fill="none" stroke-linecap="round"/>
    </g>`;
  return `<svg viewBox="0 0 240 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true" class="illus">
  ${plate(120, 172, 100)}
  ${slice(34, 66, 0.95)}${slice(118, 60, 1.0)}
</svg>`;
}

export function illustrate(a: Art, key = "i"): string {
  switch (a.kind) {
    case "cake": return cakeSVG(a, key);
    case "tiered": return tieredSVG(a, key);
    case "brownie": return brownieSVG(a, key);
    case "cupcake": return cupcakeSVG(a, key);
    case "jar": return jarSVG(a, key);
    case "bento": return bentoSVG(a, key);
    case "pinata": return pinataSVG(a, key);
    case "pastry": return pastrySVG(a, key);
  }
}

/** Large hero scene: cake on a stand with supporting bakes */
export function heroSceneSVG(): string {
  return `<svg viewBox="0 0 560 480" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Illustration of a chocolate truffle cake on a cake stand, with brownies and a cupcake" class="w-full h-full">
  <defs>
    <linearGradient id="hs-side" x1="0" x2="1"><stop offset="0" stop-color="#25100A"/><stop offset=".38" stop-color="#5A2C1E"/><stop offset=".7" stop-color="#3B1B12"/><stop offset="1" stop-color="#1E0C07"/></linearGradient>
    <linearGradient id="hs-stand" x1="0" x2="1"><stop offset="0" stop-color="#F1E6EA"/><stop offset=".45" stop-color="#FFFFFF"/><stop offset="1" stop-color="#E6D6DC"/></linearGradient>
    <radialGradient id="hs-glow" cx=".5" cy=".45" r=".55"><stop offset="0" stop-color="#FFFFFF" stop-opacity=".9"/><stop offset="1" stop-color="#FFFFFF" stop-opacity="0"/></radialGradient>
  </defs>
  <circle cx="290" cy="230" r="210" fill="#FFD3DE"/>
  <circle cx="290" cy="215" r="170" fill="url(#hs-glow)"/>
  <ellipse cx="280" cy="448" rx="230" ry="18" fill="#3E2723" opacity=".12"/>
  <!-- stand -->
  <path d="M262 340 h36 l14 92 h-64z" fill="url(#hs-stand)"/>
  <ellipse cx="280" cy="436" rx="78" ry="12" fill="#E6D6DC"/><ellipse cx="280" cy="432" rx="74" ry="10" fill="#fff"/>
  <ellipse cx="280" cy="342" rx="168" ry="26" fill="#E6D6DC"/><ellipse cx="280" cy="336" rx="168" ry="24" fill="#fff"/>
  <!-- cake -->
  <path d="M146 196 v130 a134 20 0 0 0 268 0 v-130z" fill="url(#hs-side)"/>
  <path d="M146 300 a134 20 0 0 0 268 0" stroke="#E7B98F" stroke-width="7" stroke-dasharray="1 13" stroke-linecap="round" fill="none"/>
  <ellipse cx="280" cy="196" rx="134" ry="24" fill="#2B120C"/>
  ${[[156, 26], [176, 44], [198, 22], [222, 56], [248, 30], [272, 48], [298, 24], [322, 52], [346, 30], [370, 46], [392, 22], [408, 30]]
      .map(([x, l]) => `<rect x="${x - 8}" y="196" width="16" height="${l + 14}" rx="8" fill="#2B120C"/>`).join("")}
  <path d="M146 196 a134 24 0 0 0 268 0 v12 a134 24 0 0 1 -268 0z" fill="#2B120C"/>
  <ellipse cx="270" cy="190" rx="96" ry="11" fill="#fff" opacity=".12"/>
  <path d="M160 250 q8 30 0 70" stroke="#fff" stroke-width="5" opacity=".08" fill="none" stroke-linecap="round"/>
  ${[[190, 186], [230, 178], [280, 182], [330, 178], [370, 186]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="13" fill="#3A1A12"/><circle cx="${x - 4}" cy="${y - 4}" r="4" fill="#fff" opacity=".3"/>`).join("")}
  <path d="M262 168 l18 -44 l18 44z" fill="#5B2C1E"/><path d="M270 164 l10 -26 l10 26z" fill="#8A4A33"/>
  <circle cx="232" cy="160" r="12" fill="#E23D6D"/><circle cx="228" cy="156" r="4" fill="#fff" opacity=".55"/><path d="M232 148 q6 -14 16 -16" stroke="#4E6B2A" stroke-width="3" fill="none"/>
  <!-- candle -->
  <rect x="318" y="118" width="10" height="58" rx="4" fill="#FFF" stroke="#F3C6D2" stroke-width="2"/>
  <path d="M318 132 l10 -6 M318 146 l10 -6 M318 160 l10 -6" stroke="#E23D6D" stroke-width="3"/>
  <path d="M323 92 q14 16 0 26 q-14 -10 0 -26z" fill="#FFC94A"/><path d="M323 102 q6 8 0 13 q-6 -5 0 -13z" fill="#FFF3C4"/>
  <!-- cupcake left -->
  <g transform="translate(36 318)">
    <path d="M8 44 h60 l-8 46 h-44z" fill="#F4C9D4"/>${[18, 30, 42, 54].map((v) => `<path d="M${v} 44 l-2 46" stroke="#E7A7B8" stroke-width="3"/>`).join("")}
    <ellipse cx="38" cy="44" rx="34" ry="10" fill="#EFA0B5"/><ellipse cx="38" cy="32" rx="28" ry="13" fill="#F7B8C8"/><ellipse cx="38" cy="18" rx="18" ry="10" fill="#FBD0DB"/>
    <circle cx="38" cy="4" r="7" fill="#C8102E"/>
  </g>
  <!-- brownies right -->
  <g transform="translate(430 352)">
    <path d="M0 18 l36 -14 l40 12 l-36 16z" fill="#6B3423"/><path d="M0 18 l40 14 v28 l-40 -14z" fill="#3A1A12"/><path d="M40 32 l36 -16 v28 l-36 16z" fill="#2B120C"/>
    <path d="M10 17 q10 -3 16 2 M30 10 q8 4 18 1" stroke="#8A4A33" stroke-width="2" fill="none"/>
  </g>
  <!-- sprinkles -->
  ${[[96, 120, "#FFC94A", 20], [470, 140, "#9ED8F0", -30], [120, 250, "#E23D6D", 50], [480, 260, "#7CB342", 10], [440, 70, "#E23D6D", -50], [150, 70, "#9ED8F0", 30], [70, 190, "#7CB342", -20], [500, 330, "#FFC94A", 60]]
      .map(([x, y, c, r]) => `<rect x="${x}" y="${y}" width="16" height="6" rx="3" fill="${c}" transform="rotate(${r} ${x} ${y})"/>`).join("")}
</svg>`;
}

/** Shopfront illustration for About / Contact */
export function shopSVG(): string {
  return `<svg viewBox="0 0 560 400" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Illustration of the Just Cakes shopfront" class="w-full h-full">
  <rect width="560" height="400" fill="#FFE3EA"/>
  <circle cx="460" cy="80" r="44" fill="#FFC94A" opacity=".85"/>
  <rect x="0" y="330" width="560" height="70" fill="#F3C6D2"/>
  <rect x="90" y="110" width="380" height="226" rx="6" fill="#FFFFFF"/>
  <rect x="90" y="110" width="380" height="46" fill="#2A1512"/>
  <text x="280" y="142" text-anchor="middle" font-family="Plus Jakarta Sans Variable, Arial, sans-serif" font-weight="800" font-size="26" fill="#FFFFFF">Just Cakes</text>
  <g>${Array.from({ length: 10 }, (_, i) => `<path d="M${80 + i * 40} 156 h40 v18 a20 14 0 0 1 -40 0z" fill="${i % 2 ? "#FFFFFF" : "#E23D6D"}"/>`).join("")}</g>
  <rect x="116" y="200" width="200" height="120" rx="6" fill="#FFF4E6" stroke="#2A1512" stroke-width="5"/>
  <rect x="116" y="262" width="200" height="5" fill="#2A1512"/>
  ${[150, 200, 250].map((x, i) => `<path d="M${x - 18} 256 v-18 a18 5 0 0 1 36 0 v18z" fill="${["#4A2318", "#F7B8C8", "#F7D79A"][i]}"/><ellipse cx="${x}" cy="238" rx="18" ry="5" fill="${["#2B120C", "#FFF7F2", "#FFF3DA"][i]}"/>`).join("")}
  ${[150, 200, 250].map((x) => `<rect x="${x - 16}" y="290" width="32" height="20" rx="3" fill="#6B3423"/>`).join("")}
  <rect x="344" y="200" width="100" height="136" rx="6" fill="#2A1512"/>
  <rect x="354" y="210" width="80" height="80" rx="4" fill="#FFE3EA"/>
  <circle cx="428" cy="276" r="4" fill="#FFC94A"/>
  <rect x="362" y="224" width="64" height="22" rx="4" fill="#fff"/><text x="394" y="240" text-anchor="middle" font-family="Plus Jakarta Sans Variable, Arial, sans-serif" font-weight="700" font-size="12" fill="#1F7A3F">OPEN</text>
  <path d="M60 336 v-60 a22 22 0 0 1 44 0 v60z" fill="#7CB342"/><rect x="68" y="320" width="28" height="18" rx="3" fill="#B86F1A"/>
  <path d="M478 336 v-40 a18 18 0 0 1 36 0 v40z" fill="#8BC34A"/>
</svg>`;
}
