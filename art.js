/* Grafiken als SVG: Flagge, Belgrad-Silhouette, Maskottchen „Ježko“, Figuren, Szenen. Alles eigene Zeichnungen. */
"use strict";

// ---------- Figuren ----------
const CAST = {
  marko:  { g: "m", name: "Marko",          skin: "#EAC096", hair: "#5A3825", style: "short", shirt: "#2F6FB7" },
  ana:    { g: "f", name: "Ana",            skin: "#F6D3B8", hair: "#2B1B14", style: "long",  shirt: "#D8434B" },
  mila:   { g: "f", name: "Baka Mila",      skin: "#F1CFB3", hair: "#C9C9C9", style: "bun",   shirt: "#4E8B57", extra: ["glasses"] },
  nikola: { g: "m", name: "Konobar Nikola", skin: "#D9A57B", hair: "#1E1E1E", style: "short", shirt: "#FFFFFF", extra: ["mustache", "bowtie"] },
  jelena: { g: "f", name: "Apotekarka Jelena", skin: "#F7D9C4", hair: "#E2B755", style: "pony", shirt: "#FFFFFF", extra: ["coat", "cross"] },
  dragan: { g: "m", name: "Prodavac Dragan", skin: "#E0AE85", hair: "#6B4A33", style: "bald", shirt: "#B5651D", extra: ["mustache", "cap"] },
  vesna:  { g: "f", name: "Recepcionerka Vesna", skin: "#EFC7A6", hair: "#7A2E1F", style: "bob", shirt: "#1F3A63" },
  ti_m:   { g: "m", name: "Du",             skin: "#F0C8A0", hair: "#B98A4E", style: "short", shirt: "#3BA55C" },
  ti_f:   { g: "f", name: "Du",             skin: "#F0C8A0", hair: "#8A4B2A", style: "pony",  shirt: "#8E5BD0" },
};

function avatarG(id, mood = "happy") {
  const c = CAST[id] || CAST.marko, ex = c.extra || [];
  const s = [];
  // Haare hinten
  if (c.style === "long") s.push(`<path d="M27 44 Q27 16 50 16 Q73 16 73 44 L76 76 Q50 82 24 76 Z" fill="${c.hair}"/>`);
  if (c.style === "bob") s.push(`<path d="M27 46 Q27 16 50 16 Q73 16 73 46 L73 62 Q50 66 27 62 Z" fill="${c.hair}"/>`);
  if (c.style === "pony") s.push(`<ellipse cx="74" cy="44" rx="7" ry="15" transform="rotate(18 74 44)" fill="${c.hair}"/>`);
  // Körper
  s.push(`<path d="M16 100 Q18 70 50 67 Q82 70 84 100 Z" fill="${c.shirt}" stroke="rgba(0,0,0,.12)" stroke-width="1"/>`);
  if (ex.includes("coat")) s.push(`<path d="M50 70 L42 100 M50 70 L58 100" stroke="#C9D3DE" stroke-width="2.5"/>`);
  if (ex.includes("cross")) s.push(`<path d="M64 82 h8 M68 78 v8" stroke="#1f9d55" stroke-width="3" stroke-linecap="round"/>`);
  s.push(`<rect x="44" y="56" width="12" height="14" rx="5" fill="${c.skin}"/>`);
  if (ex.includes("bowtie")) s.push(`<path d="M50 72 L41 67 L41 77 Z M50 72 L59 67 L59 77 Z" fill="#1E1E1E"/>`);
  // Kopf
  s.push(`<circle cx="50" cy="42" r="21" fill="${c.skin}"/>`);
  s.push(`<circle cx="29.5" cy="44" r="4" fill="${c.skin}"/><circle cx="70.5" cy="44" r="4" fill="${c.skin}"/>`);
  // Haare vorne
  if (c.style === "short") s.push(`<path d="M29 40 Q28 17 50 17 Q72 17 71 40 Q67 28 52 27 Q36 27 29 40 Z" fill="${c.hair}"/>`);
  if (c.style === "long" || c.style === "bob") s.push(`<path d="M29 40 Q32 18 50 18 Q68 18 71 40 Q62 27 50 29 Q38 27 29 40 Z" fill="${c.hair}"/>`);
  if (c.style === "pony") s.push(`<path d="M29 40 Q30 18 50 18 Q70 18 71 40 Q64 26 48 28 Q36 29 29 40 Z" fill="${c.hair}"/>`);
  if (c.style === "bun") s.push(`<circle cx="50" cy="16" r="8" fill="${c.hair}"/><path d="M29 41 Q29 19 50 19 Q71 19 71 41 Q64 28 50 28 Q36 28 29 41 Z" fill="${c.hair}"/>`);
  if (c.style === "bald") s.push(`<ellipse cx="31" cy="40" rx="3.5" ry="6" fill="${c.hair}"/><ellipse cx="69" cy="40" rx="3.5" ry="6" fill="${c.hair}"/>`);
  if (ex.includes("cap")) s.push(`<path d="M28 34 Q30 16 50 16 Q70 16 72 34 Z" fill="#2E5E3E"/><path d="M50 33 L80 33 Q80 37 72 37 L50 37 Z" fill="#244B31"/>`);
  // Gesicht
  s.push(`<circle cx="42.5" cy="43" r="2.6" fill="#2B2B2B"/><circle cx="57.5" cy="43" r="2.6" fill="#2B2B2B"/>`);
  s.push(`<circle cx="38" cy="50" r="3" fill="#F29A9A" opacity=".45"/><circle cx="62" cy="50" r="3" fill="#F29A9A" opacity=".45"/>`);
  if (ex.includes("mustache")) s.push(`<path d="M41 50 Q50 45 59 50 Q50 53 41 50 Z" fill="${c.hair === "#1E1E1E" ? "#1E1E1E" : "#5a3b28"}"/>`);
  if (mood === "talk") s.push(`<ellipse cx="50" cy="54.5" rx="4.5" ry="3.5" fill="#7A2B2B"/>`);
  else if (mood === "sad") s.push(`<path d="M44 56 Q50 51 56 56" stroke="#7A2B2B" stroke-width="2.4" fill="none" stroke-linecap="round"/>`);
  else s.push(`<path d="M43 52.5 Q50 59 57 52.5" stroke="#7A2B2B" stroke-width="2.4" fill="none" stroke-linecap="round"/>`);
  if (ex.includes("glasses")) s.push(`<g stroke="#444" stroke-width="1.6" fill="none"><circle cx="42.5" cy="43" r="5.5"/><circle cx="57.5" cy="43" r="5.5"/><path d="M48 43 h4"/></g>`);
  return s.join("");
}
function avatar(id, size = 56, mood, bg = true) {
  return `<svg class="ava" width="${size}" height="${size}" viewBox="0 0 100 100" aria-hidden="true">${bg ? `<circle cx="50" cy="50" r="50" fill="#EAF1FB"/>` : ""}<clipPath id="cl${id}${size}"><circle cx="50" cy="50" r="50"/></clipPath><g clip-path="${bg ? `url(#cl${id}${size})` : ""}">${avatarG(id, mood)}</g></svg>`;
}

// ---------- Maskottchen Ježko (Igel mit Šajkača) ----------
function mascot(size = 110, mood = "happy") {
  let spikes = "";
  for (let i = 0; i <= 12; i++) {
    const a = Math.PI + (i / 12) * Math.PI, a2 = Math.PI + ((i + 0.5) / 12) * Math.PI;
    const x1 = 60 + Math.cos(a) * 44, y1 = 74 + Math.sin(a) * 40, x2 = 60 + Math.cos(a2) * 56, y2 = 74 + Math.sin(a2) * 52;
    spikes += `${x1.toFixed(1)},${y1.toFixed(1)} ${x2.toFixed(1)},${y2.toFixed(1)} `;
  }
  const mouth = mood === "sad" ? `<path d="M52 92 Q60 86 68 92" stroke="#3a2418" stroke-width="3" fill="none" stroke-linecap="round"/>`
    : mood === "cheer" ? `<path d="M50 86 Q60 100 70 86 Z" fill="#8B2C2C"/>`
    : `<path d="M51 88 Q60 96 69 88" stroke="#3a2418" stroke-width="3" fill="none" stroke-linecap="round"/>`;
  const arms = mood === "cheer" ? `<path d="M28 96 Q14 80 18 66" stroke="#C99B6D" stroke-width="8" stroke-linecap="round" fill="none"/><path d="M92 96 Q106 80 102 66" stroke="#C99B6D" stroke-width="8" stroke-linecap="round" fill="none"/>`
    : `<path d="M30 100 Q22 106 26 112" stroke="#C99B6D" stroke-width="8" stroke-linecap="round" fill="none"/><path d="M90 100 Q98 106 94 112" stroke="#C99B6D" stroke-width="8" stroke-linecap="round" fill="none"/>`;
  return `<svg class="mascot" width="${size}" height="${size}" viewBox="0 0 120 125" aria-hidden="true">
    ${arms}
    <polygon points="${spikes} 116,74 4,74" fill="#6B4A33"/>
    <ellipse cx="60" cy="86" rx="40" ry="34" fill="#8A5F3F"/>
    <ellipse cx="60" cy="90" rx="29" ry="26" fill="#E9C9A2"/>
    <ellipse cx="44" cy="120" rx="11" ry="5" fill="#6B4A33"/><ellipse cx="76" cy="120" rx="11" ry="5" fill="#6B4A33"/>
    <circle cx="50" cy="80" r="5.5" fill="#fff"/><circle cx="70" cy="80" r="5.5" fill="#fff"/>
    <circle cx="51" cy="81" r="3.2" fill="#222"/><circle cx="71" cy="81" r="3.2" fill="#222"/>
    <circle cx="52" cy="79.6" r="1" fill="#fff"/><circle cx="72" cy="79.6" r="1" fill="#fff"/>
    <ellipse cx="60" cy="87" rx="4.5" ry="3.5" fill="#2a1a12"/>
    <circle cx="44" cy="91" r="4" fill="#F29A9A" opacity=".55"/><circle cx="76" cy="91" r="4" fill="#F29A9A" opacity=".55"/>
    ${mouth}
    <!-- Šajkača -->
    <path d="M34 50 Q36 36 48 34 Q60 42 72 34 Q84 36 86 50 Z" fill="#55623F"/>
    <path d="M32 50 L88 50 L86 56 L34 56 Z" fill="#46532F"/>
    <circle cx="60" cy="47" r="3" fill="#C6363C"/><circle cx="60" cy="47" r="1.6" fill="#fff"/>
  </svg>`;
}

// ---------- Flaggen: Serbien (Trikolore Rot-Blau-Weiß) und Deutschland (Schwarz-Rot-Gold) ----------
const FLAG_COLORS = { rs: ["#C6363C", "#0C4076", "#FFFFFF"], de: ["#1A1A1A", "#DD0000", "#FFCE00"] };
function flag(country = "rs", w = 54) {
  const [a, b, c] = FLAG_COLORS[country], h = Math.round(w * 0.66);
  const label = country === "rs" ? "Serbische Flagge" : "Deutsche Flagge";
  return `<svg class="flag" width="${w}" height="${h}" viewBox="0 0 90 60" aria-label="${label}">
    <defs><clipPath id="fc-${country}"><rect width="90" height="60" rx="8"/></clipPath>
    <linearGradient id="fs-${country}" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity=".18"/><stop offset=".5" stop-color="#000" stop-opacity=".08"/><stop offset="1" stop-color="#fff" stop-opacity=".15"/></linearGradient></defs>
    <g clip-path="url(#fc-${country})"><rect width="90" height="20" fill="${a}"/><rect y="20" width="90" height="20" fill="${b}"/><rect y="40" width="90" height="20" fill="${c}"/>
    <rect width="90" height="60" fill="url(#fs-${country})"/></g>
    <rect x=".75" y=".75" width="88.5" height="58.5" rx="7.5" fill="none" stroke="rgba(0,0,0,.15)" stroke-width="1.5"/>
  </svg>`;
}

// ---------- Belgrad-Silhouette: Kalemegdan (Sahat-Turm, Pobednik), Hram Svetog Save, Narodna skupština ----------
function skyline() {
  const win = (x, y, n, dx, w = 5, h = 9, col = "#9DB7D5") => Array.from({ length: n }, (_, i) => `<path d="M${x + i * dx} ${y + h} v-${h - w / 2} a${w / 2} ${w / 2} 0 0 1 ${w} 0 v${h - w / 2} z" fill="${col}"/>`).join("");
  return `<svg class="skyline" viewBox="0 0 400 170" preserveAspectRatio="xMidYMax slice" aria-label="Belgrad">
    <defs><linearGradient id="riv" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5FA3E0"/><stop offset="1" stop-color="#2E6FB0"/></linearGradient></defs>
    <circle cx="335" cy="38" r="16" fill="#FFD66B" opacity=".9"/>
    <!-- Wolken -->
    <g fill="#fff" opacity=".55"><ellipse cx="70" cy="30" rx="22" ry="7"/><ellipse cx="86" cy="25" rx="14" ry="7"/><ellipse cx="250" cy="22" rx="18" ry="6"/></g>
    <!-- Kalemegdan: Festungsmauer, Sahat-kula, Pobednik -->
    <path d="M0 132 L0 112 h8 v-5 h7 v5 h8 v-5 h7 v5 h8 v-5 h7 v5 h8 v-5 h7 v5 h12 L72 132 Z" fill="#B9A585"/>
    <rect x="22" y="78" width="16" height="34" fill="#CDBB9A"/><path d="M20 78 h20 l-10 -14 z" fill="#4E6E5D"/><rect x="29.5" y="56" width="1.2" height="9" fill="#555"/>
    <circle cx="30" cy="88" r="4.6" fill="#fff" stroke="#6b5a40" stroke-width="1"/><path d="M30 88 v-3 M30 88 h2.4" stroke="#333" stroke-width=".8"/>
    <rect x="53" y="56" width="5" height="56" fill="#D9D3C7"/><rect x="51" y="54" width="9" height="3" fill="#C9C1B1"/>
    <path d="M55.5 41 l2 3 l-1 6 h2 l-1.5 4 h-3 l-1.5 -4 h2 l-1 -6 z" fill="#3E5C50"/><path d="M57 45 l5 -3" stroke="#3E5C50" stroke-width="1.2"/>
    <!-- Hram Svetog Save -->
    <g>
      <rect x="128" y="88" width="104" height="44" fill="#F3EEE4"/>
      <rect x="120" y="96" width="14" height="36" fill="#EDE6D9"/><rect x="226" y="96" width="14" height="36" fill="#EDE6D9"/>
      <path d="M120 96 a7 7 0 0 1 14 0 z" fill="#5E9C7E"/><path d="M226 96 a7 7 0 0 1 14 0 z" fill="#5E9C7E"/>
      <rect x="146" y="70" width="68" height="20" fill="#EFE8DB"/>
      <path d="M140 90 a12 12 0 0 1 24 0 z" fill="#5E9C7E"/><path d="M196 90 a12 12 0 0 1 24 0 z" fill="#5E9C7E"/>
      <path d="M150 72 Q180 22 210 72 Z" fill="#4E8F70"/><path d="M158 70 Q180 34 202 70" stroke="#3E7A5D" stroke-width="2" fill="none"/>
      <rect x="178.6" y="22" width="2.8" height="18" fill="#D4AF37"/><rect x="174" y="27" width="12" height="2.6" fill="#D4AF37"/><circle cx="180" cy="41" r="3" fill="#D4AF37"/>
      ${win(150, 104, 8, 8, 5, 12)}${win(156, 75, 6, 9, 4, 9, "#B9CDE2")}
      <path d="M170 132 v-14 a10 10 0 0 1 20 0 v14 z" fill="#C9B79A"/>
    </g>
    <!-- Narodna skupština -->
    <g>
      <rect x="268" y="96" width="102" height="36" fill="#E7E0D3"/>
      <rect x="296" y="86" width="46" height="12" fill="#DDD5C6"/>
      <path d="M303 86 Q319 56 335 86 Z" fill="#4E8F70"/><rect x="317.8" y="60" width="2.4" height="8" fill="#D4AF37"/>
      <path d="M296 98 L319 88 L342 98 Z" fill="#D4CBB9"/>
      ${Array.from({ length: 6 }, (_, i) => `<rect x="${299 + i * 8}" y="99" width="3" height="22" fill="#F5F0E6"/>`).join("")}
      ${win(272, 104, 3, 8, 4, 10)}${win(348, 104, 3, 8, 4, 10)}
      <rect x="268" y="121" width="102" height="11" fill="#D2C8B4"/>
    </g>
    <!-- Wohnhäuser -->
    <rect x="80" y="104" width="34" height="28" fill="#F0B68A"/><path d="M78 104 l19 -12 l19 12z" fill="#B5523B"/>${win(85, 112, 3, 9, 4, 8, "#fff")}
    <rect x="240" y="108" width="24" height="24" fill="#F6D58E"/><path d="M238 108 l14 -10 l14 10z" fill="#B5523B"/>
    <rect x="374" y="102" width="26" height="30" fill="#A7C7E7"/><path d="M372 102 l15 -10 l15 10z" fill="#B5523B"/>
    <!-- Bäume -->
    <g fill="#4FA35E"><circle cx="76" cy="124" r="8"/><circle cx="119" cy="124" r="7"/><circle cx="262" cy="124" r="8"/><circle cx="8" cy="126" r="7"/></g>
    <!-- Fluss Sava mit Brücke -->
    <rect x="0" y="132" width="400" height="38" fill="url(#riv)"/>
    <path d="M0 140 Q50 136 100 140 T200 140 T300 140 T400 140" stroke="#fff" stroke-width="1" opacity=".5" fill="none"/>
    <path d="M150 150 Q200 120 250 150" stroke="#fff" stroke-width="3" fill="none" opacity=".85"/><rect x="140" y="148" width="120" height="3" fill="#fff" opacity=".85"/>
    <text x="392" y="164" font-size="9" fill="#fff" text-anchor="end" opacity=".85" font-family="sans-serif">Beograd</text>
  </svg>`;
}

// ---------- Szenen pro Modul ----------
const SCENE = {
  0:  { bg: "#E9F1FB", cast: ["ana"], props: "board" },
  1:  { bg: "#E9F1FB", cast: ["ti", "mila"], props: "bakery" },
  2:  { bg: "#E9F1FB", cast: ["ti", "marko"], props: "party" },
  3:  { bg: "#E9F1FB", cast: ["ti", "dragan"], props: "kiosk" },
  4:  { bg: "#E9F1FB", cast: ["ti", "nikola"], props: "cafe" },
  5:  { bg: "#E9F1FB", cast: ["ti", "dragan"], props: "market" },
  6:  { bg: "#E9F1FB", cast: ["ti", "mila"], props: "street" },
  7:  { bg: "#E9F1FB", cast: ["ti", "nikola"], props: "kafana" },
  8:  { bg: "#E9F1FB", cast: ["ti", "marko"], props: "phone" },
  9:  { bg: "#E9F1FB", cast: ["ti", "mila"], props: "home" },
  10: { bg: "#E9F1FB", cast: ["ti", "jelena"], props: "pharmacy" },
  11: { bg: "#E9F1FB", cast: ["ti", "marko"], props: "office" },
  12: { bg: "#E9F1FB", cast: ["ti", "vesna"], props: "hotel" },
};
function sign(x, y, txt, bg = "#0C4076", col = "#fff") {
  const w = txt.length * 9 + 18;
  return `<rect x="${x - w / 2}" y="${y}" width="${w}" height="20" rx="5" fill="${bg}"/><text x="${x}" y="${y + 14.5}" font-size="12" font-weight="700" fill="${col}" text-anchor="middle" font-family="sans-serif" letter-spacing="1">${txt}</text>`;
}
const PROPS = {
  board: () => `<rect x="70" y="18" width="220" height="92" rx="6" fill="#24443A" stroke="#8B6B4A" stroke-width="6"/><text x="180" y="62" font-size="30" fill="#fff" text-anchor="middle" font-family="sans-serif" font-weight="700">Č Ć Š Ž Đ</text><text x="180" y="94" font-size="16" fill="#cfe" text-anchor="middle" font-family="sans-serif">dž · lj · nj</text>`,
  bakery: () => `${sign(180, 10, "PEKARA", "#B5523B")}<rect x="0" y="118" width="360" height="52" fill="#B98A5A"/><rect x="0" y="112" width="360" height="8" fill="#9C6F43"/>${[120, 150, 180, 210, 240].map((x, i) => `<ellipse cx="${x}" cy="108" rx="13" ry="7" fill="${i % 2 ? "#D9A15B" : "#C68642"}"/>`).join("")}<rect x="140" y="44" width="80" height="40" rx="4" fill="#fff" opacity=".6"/><text x="180" y="70" font-size="20" text-anchor="middle">🥐🥖🥨</text>`,
  party: () => `${["#E8505B", "#F9D56E", "#14B1AB", "#8E5BD0"].map((c, i) => `<ellipse cx="${120 + i * 40}" cy="${30 + (i % 2) * 10}" rx="11" ry="14" fill="${c}"/><path d="M${120 + i * 40} ${44 + (i % 2) * 10} q4 16 -2 30" stroke="#999" fill="none"/>`).join("")}<path d="M0 12 Q90 40 180 12 T360 12" stroke="#C6363C" stroke-width="2" fill="none"/>${Array.from({ length: 9 }, (_, i) => `<path d="M${20 + i * 40} ${18 + Math.sin(i) * 6} l8 12 l8 -12 z" fill="${["#C6363C", "#0C4076", "#fff"][i % 3]}"/>`).join("")}<rect x="0" y="140" width="360" height="30" fill="#CDBDE6"/>`,
  kiosk: () => `<rect x="125" y="40" width="110" height="80" fill="#F5F5F5" stroke="#C6363C" stroke-width="3"/><rect x="118" y="30" width="124" height="16" fill="#C6363C"/><text x="180" y="42.5" font-size="11" font-weight="700" fill="#fff" text-anchor="middle" font-family="sans-serif">KIOSK</text><rect x="135" y="56" width="90" height="36" fill="#CFE6F7"/><text x="180" y="82" font-size="20" text-anchor="middle">📰💧🍞</text><rect x="0" y="130" width="360" height="40" fill="#A9A9A9"/>`,
  cafe: () => `${sign(180, 10, "KAFIĆ", "#6B4A33")}<rect x="120" y="40" width="120" height="58" rx="4" fill="#BFE0F5" stroke="#6B4A33" stroke-width="4"/><path d="M180 40 v58 M120 69 h120" stroke="#6B4A33" stroke-width="3"/><ellipse cx="180" cy="128" rx="60" ry="8" fill="#7A5236"/><rect x="176" y="128" width="8" height="42" fill="#5a3b28"/><text x="180" y="124" font-size="20" text-anchor="middle">☕ 🥛</text>`,
  market: () => `${sign(180, 6, "PIJACA", "#2E7D32")}<path d="M90 34 h180 l12 22 h-204 z" fill="#C6363C"/>${Array.from({ length: 6 }, (_, i) => `<path d="M${102 + i * 30} 34 h15 l3 22 h-21 z" fill="#fff"/>`).join("")}<rect x="96" y="56" width="168" height="60" fill="#C8A26B"/><rect x="90" y="112" width="180" height="12" fill="#8B6B4A"/><text x="180" y="104" font-size="24" text-anchor="middle">🍅🍎🥔🍇</text>`,
  street: () => `<rect x="20" y="30" width="60" height="110" fill="#F0B68A"/><rect x="280" y="40" width="70" height="100" fill="#A7C7E7"/>${[0, 1, 2].map(i => `<rect x="${32 + (i % 2) * 22}" y="${44 + Math.floor(i / 2) * 30}" width="14" height="18" fill="#fff"/>`).join("")}<rect x="0" y="140" width="360" height="30" fill="#8C8C8C"/><path d="M0 155 h360" stroke="#fff" stroke-width="2" stroke-dasharray="14 10"/><rect x="176" y="40" width="4" height="100" fill="#555"/>${sign(178, 30, "STANICA", "#0C4076")}<text x="300" y="130" font-size="30">🚌</text>`,
  kafana: () => `${sign(180, 8, "KAFANA", "#7A2E1F")}<rect x="0" y="0" width="360" height="170" fill="url(#wood)" opacity=".35"/><ellipse cx="180" cy="120" rx="80" ry="12" fill="#fff"/>${Array.from({ length: 8 }, (_, i) => `<rect x="${104 + i * 19}" y="110" width="9.5" height="20" fill="#C6363C" opacity=".8"/>`).join("")}<rect x="100" y="120" width="160" height="50" fill="#fff"/>${Array.from({ length: 16 }, (_, i) => `<rect x="${100 + (i % 8) * 20}" y="${120 + Math.floor(i / 8) * 20 + ((i % 2) * 0)}" width="10" height="10" fill="#C6363C" opacity=".85" transform="translate(${(Math.floor(i / 8) % 2) * 10} 0)"/>`).join("")}<text x="180" y="112" font-size="22" text-anchor="middle">🍖🥗🍷</text><text x="60" y="70" font-size="26">🪕</text>`,
  phone: () => `<rect x="0" y="0" width="180" height="170" fill="#F4F7FB"/><rect x="180" y="0" width="180" height="170" fill="#DDE9F7"/><path d="M180 0 v170" stroke="#fff" stroke-width="4" stroke-dasharray="8 6"/><text x="150" y="60" font-size="28">📱</text><text x="186" y="60" font-size="28">📱</text><text x="166" y="40" font-size="16">💬</text>`,
  home: () => `<rect x="140" y="20" width="80" height="60" fill="#BFE0F5" stroke="#fff" stroke-width="6"/><path d="M180 20 v60 M140 50 h80" stroke="#fff" stroke-width="4"/><rect x="110" y="110" width="140" height="34" rx="10" fill="#C6363C" opacity=".75"/><rect x="104" y="100" width="20" height="44" rx="8" fill="#A92F35"/><rect x="236" y="100" width="20" height="44" rx="8" fill="#A92F35"/><text x="262" y="100" font-size="26">🌿</text><text x="98" y="70" font-size="20">🖼️</text>`,
  pharmacy: () => `<rect x="160" y="10" width="40" height="40" rx="6" fill="#1f9d55"/><path d="M180 18 v24 M168 30 h24" stroke="#fff" stroke-width="7"/>${sign(180, 54, "APOTEKA", "#1f9d55")}${[90, 110].map(y => `<rect x="100" y="${y}" width="160" height="4" fill="#9DB7A8"/>`).join("")}<text x="180" y="106" font-size="16" text-anchor="middle">💊🧴💊🧴💊🧴</text><rect x="0" y="130" width="360" height="40" fill="#fff"/>`,
  office: () => `<rect x="130" y="16" width="100" height="60" fill="#BFE0F5" stroke="#fff" stroke-width="5"/><rect x="100" y="112" width="160" height="10" fill="#7A5236"/><rect x="150" y="84" width="60" height="30" rx="3" fill="#333"/><rect x="154" y="88" width="52" height="22" fill="#7FB2F0"/><text x="234" y="110" font-size="22">🌿</text><text x="108" y="110" font-size="18">☕</text>`,
  hotel: () => `${sign(180, 8, "HOTEL", "#1F3A63", "#F3D27A")}<rect x="96" y="108" width="168" height="62" fill="#7A5236"/><rect x="90" y="102" width="180" height="10" fill="#5a3b28"/><rect x="120" y="36" width="120" height="50" fill="#5a3b28" opacity=".25"/>${Array.from({ length: 8 }, (_, i) => `<text x="${130 + (i % 4) * 27}" y="${56 + Math.floor(i / 4) * 22}" font-size="13">🔑</text>`).join("")}<text x="236" y="100" font-size="20">🛎️</text>`,
};
function scene(modId, gender) {
  const sc = SCENE[modId] || SCENE[1];
  const ids = sc.cast.map(c => c === "ti" ? (gender === "f" ? "ti_f" : "ti_m") : c);
  const pos = ids.length === 1 ? [[250, 70]] : [[22, 66], [242, 66]];
  const people = ids.map((id, i) => `<svg x="${pos[i][0]}" y="${pos[i][1]}" width="100" height="104" viewBox="0 0 100 100">${avatarG(id, "happy")}</svg>`).join("");
  return `<svg class="scene" viewBox="0 0 360 170" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <defs><pattern id="wood" width="40" height="20" patternUnits="userSpaceOnUse"><rect width="40" height="20" fill="#8B5E3C"/><path d="M0 10 h40" stroke="#6B4A33"/></pattern></defs>
    <rect width="360" height="170" fill="${sc.bg}"/>${(PROPS[sc.props] || (() => ""))()}${people}</svg>`;
}
function partnerOf(modId) { const sc = SCENE[modId] || SCENE[1]; return sc.cast.find(c => c !== "ti") || "ana"; }
