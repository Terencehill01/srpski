/* Sehenswürdigkeiten Serbiens als verspielte Hintergrundbilder im Lernpfad (eigene Zeichnungen). */
"use strict";
const LANDMARKS = [
  { name: "Petrovaradin · Novi Sad", draw: lmPetrovaradin },
  { name: "Kućica na Drini · Bajina Bašta", draw: lmDrina },
  { name: "Manastir Studenica", draw: lmStudenica },
  { name: "Đavolja Varoš", draw: lmDjavolja },
  { name: "Šarganska osmica · Mokra Gora", draw: lmSargan },
  { name: "Golubačka tvrđava · Dunav", draw: lmGolubac },
  { name: "Meandri Uvca", draw: lmUvac },
  { name: "Gradska kuća · Subotica", draw: lmSubotica },
  { name: "Manastir Žiča", draw: lmZica },
  { name: "Resavska pećina", draw: lmResava },
  { name: "Felix Romuliana · Gamzigrad", draw: lmRomuliana },
  { name: "Tara · Banjska stena", draw: lmTara },
  { name: "Niška tvrđava", draw: lmNis },
];
const LMC = { gold: "#E9B730", copper: "#1F7A6B", stone: "#EBD9B0", stoneD: "#D2B57E", roof: "#D9573A", green: "#79B84A", greenD: "#4F9A3C", hill: "#9CCB6A", water: "#3D9BE6", waterD: "#2A7FCC", sky: "#7FC8F5" };
function lmCross(x, y, s = 1) {
  return `<g stroke="${LMC.gold}" stroke-width="${2.4 * s}" stroke-linecap="round"><path d="M${x} ${y} V${y + 20 * s}"/><path d="M${x - 3 * s} ${y + 4 * s} H${x + 3 * s}"/><path d="M${x - 6 * s} ${y + 8 * s} H${x + 6 * s}"/><path d="M${x - 4 * s} ${y + 16 * s} L${x + 4 * s} ${y + 13 * s}"/></g>`;
}
function lmDome(cx, by, r, col = LMC.copper) { return `<path d="M${cx - r} ${by} C${cx - r} ${by - r * 1.2} ${cx - r * .4} ${by - r * 1.6} ${cx} ${by - r * 1.75} C${cx + r * .4} ${by - r * 1.6} ${cx + r} ${by - r * 1.2} ${cx + r} ${by} Z" fill="${col}"/>`; }
function lmWin(x, y, w, h, col = "#8FB3D9") { return `<path d="M${x} ${y + h} v-${h - w / 2} a${w / 2} ${w / 2} 0 0 1 ${w} 0 v${h - w / 2} z" fill="${col}"/>`; }
function lmTree(x, y, s = 1, c = LMC.greenD) {
  return `<rect x="${x - 2.5 * s}" y="${y - 6 * s}" width="${5 * s}" height="${18 * s}" fill="#7A5A3A"/><circle cx="${x}" cy="${y - 20 * s}" r="${17 * s}" fill="${c}"/><path d="M${x - 17 * s} ${y - 20 * s} a${17 * s} ${17 * s} 0 0 0 ${34 * s} 0 z" fill="#000" opacity=".12"/><circle cx="${x - 6 * s}" cy="${y - 27 * s}" r="${6 * s}" fill="#fff" opacity=".18"/>`;
}
function lmBush(x, y, r = 12, c = LMC.green) { return `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/><circle cx="${x + r * .9}" cy="${y + 3}" r="${r * .8}" fill="${c}"/><path d="M${x - r} ${y} a${r} ${r} 0 0 0 ${2 * r} 0z" fill="#000" opacity=".1"/>`; }
function lmHills(y = 300, c1 = LMC.hill, c2 = "#93C98C") {
  return `<path d="M0 ${y} Q90 ${y - 50} 180 ${y - 10} T360 ${y - 20} V380 H0 Z" fill="${c1}"/><path d="M0 ${y + 30} Q120 ${y} 240 ${y + 25} T360 ${y + 20} V380 H0 Z" fill="${c2}"/>`;
}
function lmSun(x = 300, y = 60) {
  const rays = Array.from({ length: 10 }, (_, i) => { const a = i / 10 * Math.PI * 2; return `<path d="M${(x + Math.cos(a) * 34).toFixed(1)} ${(y + Math.sin(a) * 34).toFixed(1)} L${(x + Math.cos(a) * 46).toFixed(1)} ${(y + Math.sin(a) * 46).toFixed(1)}"/>`; }).join("");
  return `<g stroke="#FFD34A" stroke-width="5" stroke-linecap="round">${rays}</g><circle cx="${x}" cy="${y}" r="26" fill="#FFCF3A"/><circle cx="${x - 7}" cy="${y - 7}" r="11" fill="#FFE07A" opacity=".7"/>`;
}
function lmCloud(x, y, s = 1) { return `<g fill="#FFF8EA"><ellipse cx="${x}" cy="${y}" rx="${34 * s}" ry="${12 * s}"/><circle cx="${x - 12 * s}" cy="${y - 8 * s}" r="${13 * s}"/><circle cx="${x + 9 * s}" cy="${y - 12 * s}" r="${16 * s}"/></g>`; }

function lmPetrovaradin() {
  return `${lmSun(70, 70)}
  <path d="M0 260 L60 210 H250 L320 250 V300 H0 Z" fill="${LMC.stoneD}"/>
  <path d="M40 222 H270" stroke="#B39C74" stroke-width="3"/><path d="M60 210 l8-10 h8 l8 10 M120 210 l8-10 h8 l8 10 M180 210 l8-10 h8 l8 10" fill="${LMC.stoneD}"/>
  <rect x="150" y="120" width="44" height="92" fill="#F4EFE6"/><rect x="146" y="114" width="52" height="8" fill="#DDD3C0"/>
  <circle cx="172" cy="148" r="15" fill="#fff" stroke="#6B5A40" stroke-width="3"/><path d="M172 148 V137 M172 148 L163 148" stroke="#333" stroke-width="3"/>
  <path d="M146 114 L172 74 L198 114 Z" fill="${LMC.roof}"/><path d="M172 74 V56" stroke="#555" stroke-width="3"/>
  ${lmWin(164, 176, 16, 26)}
  <path d="M0 300 Q90 288 180 300 T360 300 V380 H0 Z" fill="${LMC.water}"/><path d="M20 330 q30-8 60 0 M200 345 q30-8 60 0" stroke="#fff" stroke-width="3" fill="none" opacity=".6"/>`;
}
function lmDrina() {
  return `${lmSun()}${lmHills(250)}
  <path d="M0 290 Q180 270 360 290 V380 H0 Z" fill="${LMC.water}"/><path d="M30 320 q30-8 60 0 M230 340 q30-8 60 0" stroke="#fff" stroke-width="3" fill="none" opacity=".6"/>
  <path d="M120 300 Q130 230 180 222 Q230 230 240 300 Z" fill="#9C8F80"/><path d="M140 300 Q150 250 180 244" stroke="#857868" stroke-width="4" fill="none"/>
  <rect x="152" y="186" width="56" height="40" fill="#B9844F"/><path d="M144 188 L180 160 L216 188 Z" fill="#7A4E2C"/>
  <rect x="172" y="202" width="14" height="24" fill="#6B4426"/><rect x="194" y="198" width="10" height="10" fill="#F6E7B0"/><rect x="158" y="198" width="10" height="10" fill="#F6E7B0"/>
  ${lmTree(60, 250, 1.2)}${lmTree(300, 245, 1.1)}`;
}
function lmStudenica() {
  return `${lmSun(290, 60)}${lmHills(300)}<ellipse cx="180" cy="284" rx="170" ry="26" fill="${LMC.green}"/>
  <rect x="90" y="170" width="180" height="110" fill="#F7F3EA"/><path d="M84 172 L180 136 L276 172 Z" fill="${LMC.roof}"/>
  <rect x="150" y="104" width="60" height="44" fill="#F1EADD"/>${lmWin(160, 114, 10, 24)}${lmWin(175, 114, 10, 24)}${lmWin(190, 114, 10, 24)}
  ${lmDome(180, 104, 32, LMC.roof)}${lmCross(180, 30, 1.1)}
  ${lmWin(110, 200, 16, 34)}${lmWin(234, 200, 16, 34)}<path d="M162 280 v-40 a18 18 0 0 1 36 0 v40 z" fill="#C9B79A"/><path d="M166 240 a14 14 0 0 1 28 0" stroke="${LMC.gold}" stroke-width="4" fill="none"/>
  <path d="M90 220 H270" stroke="#E2D9C8" stroke-width="3"/>
  ${lmTree(50, 270, 1.3, "#3F8A4E")}${lmTree(312, 268, 1.2, "#3F8A4E")}`;
}
function lmDjavolja() {
  const pyr = (x, h, w) => `<path d="M${x - w} 300 L${x - 5} ${300 - h} H${x + 5} L${x + w} 300 Z" fill="#D49A6A"/><path d="M${x - 5} ${300 - h} L${x - w * .4} 300" stroke="#B97C4E" stroke-width="3"/><ellipse cx="${x}" cy="${300 - h - 8}" rx="${w * .55}" ry="11" fill="#7D6E63"/>`;
  return `${lmSun(80, 70)}<path d="M0 260 Q180 220 360 255 V300 H0 Z" fill="#E8B98F"/>
  ${pyr(70, 120, 26)}${pyr(130, 170, 30)}${pyr(195, 140, 28)}${pyr(255, 190, 32)}${pyr(315, 110, 24)}
  ${lmHills(300, "#C9A57E", "#B9926A")}`;
}
function lmSargan() {
  return `${lmSun(300, 60)}
  <path d="M0 300 L120 120 L200 200 L260 150 L360 300 Z" fill="#8DC79A"/><path d="M100 150 L120 120 L140 150 Z" fill="#fff" opacity=".7"/>
  <path d="M60 270 C 120 240 220 260 250 230 C 280 200 160 190 150 215 C 140 240 250 250 300 280" stroke="#7A5A3A" stroke-width="5" fill="none" stroke-dasharray="10 5"/>
  <g transform="translate(150 250)"><rect x="0" y="0" width="70" height="28" rx="4" fill="#C1393F"/><rect x="48" y="-16" width="22" height="20" fill="#2E3440"/><rect x="10" y="-12" width="10" height="14" fill="#2E3440"/>
    <circle cx="14" cy="32" r="9" fill="#2E3440"/><circle cx="40" cy="32" r="9" fill="#2E3440"/><circle cx="60" cy="32" r="7" fill="#2E3440"/><rect x="-24" y="6" width="22" height="20" rx="3" fill="#D9A05B"/><circle cx="-12" cy="30" r="6" fill="#2E3440"/></g>
  <g fill="#fff" opacity=".85"><circle cx="165" cy="226" r="9"/><circle cx="158" cy="208" r="12"/><circle cx="146" cy="186" r="15"/></g>
  ${lmTree(40, 290, 1.2, "#3F8A4E")}${lmTree(330, 290, 1.1, "#3F8A4E")}
  <path d="M0 300 H360 V380 H0 Z" fill="#93C98C"/>`;
}
function lmGolubac() {
  const tower = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${LMC.stone}"/><path d="M${x - 4} ${y} L${x + w / 2} ${y - w * .9} L${x + w + 4} ${y} Z" fill="${LMC.roof}"/><rect x="${x + w / 2 - 4}" y="${y + 14}" width="8" height="12" fill="#6B5A40"/>`;
  return `${lmSun(70, 60)}<path d="M0 300 L60 140 L200 200 L360 160 V300 Z" fill="#9AB98E"/>
  <path d="M40 300 L80 210 L160 240 L240 200 L320 300 Z" fill="${LMC.stoneD}"/>
  ${tower(70, 170, 30, 70)}${tower(140, 200, 28, 60)}${tower(210, 150, 34, 80)}${tower(280, 210, 26, 70)}
  <path d="M100 210 L140 230 M168 228 L210 200 M244 190 L280 230" stroke="${LMC.stoneD}" stroke-width="10"/>
  <path d="M0 290 Q180 278 360 290 V380 H0 Z" fill="${LMC.water}"/><path d="M40 320 q30-8 60 0 M220 340 q30-8 60 0" stroke="#fff" stroke-width="3" fill="none" opacity=".6"/>`;
}
function lmUvac() {
  return `${lmSun(80, 60)}<rect x="0" y="120" width="360" height="260" fill="#9ED19A"/>
  <path d="M0 150 Q60 120 120 150 T240 140 T360 150" stroke="#83C07F" stroke-width="30" fill="none"/>
  <path d="M30 380 C 30 300 140 320 140 260 C 140 200 40 220 40 170 C 40 120 180 130 200 170 C 220 210 320 210 320 160 C 320 120 360 120 360 120" stroke="${LMC.water}" stroke-width="26" fill="none" stroke-linecap="round"/>
  <path d="M30 380 C 30 300 140 320 140 260 C 140 200 40 220 40 170 C 40 120 180 130 200 170 C 220 210 320 210 320 160" stroke="#fff" stroke-width="3" fill="none" opacity=".4" stroke-dasharray="14 18"/>
  <g transform="translate(250 70)" fill="#5C4A3A"><path d="M0 0 Q-30 -14 -60 4 Q-30 -2 0 8 Q30 -2 60 4 Q30 -14 0 0Z"/><circle cx="0" cy="2" r="6" fill="#E8DCC4"/></g>
  ${lmTree(320, 330, 1.2, "#3F8A4E")}${lmTree(220, 300, 1, "#3F8A4E")}`;
}
function lmSubotica() {
  return `${lmSun(300, 50)}
  <rect x="60" y="170" width="240" height="120" fill="#F4E3C1"/><path d="M52 172 L180 150 L308 172 Z" fill="#7FB8A0"/>
  <rect x="160" y="80" width="40" height="100" fill="#F0D9AE"/><path d="M156 82 Q180 30 204 82 Z" fill="#7FB8A0"/><path d="M180 44 V24" stroke="${LMC.gold}" stroke-width="4"/><circle cx="180" cy="22" r="5" fill="${LMC.gold}"/>
  <circle cx="180" cy="110" r="10" fill="#fff" stroke="#8a6a48" stroke-width="3"/>
  ${[80, 112, 216, 248].map(x => lmWin(x, 196, 18, 30, "#8FB3D9")).join("")}${[80, 112, 216, 248].map(x => lmWin(x, 244, 18, 30, "#8FB3D9")).join("")}
  <path d="M60 236 H300" stroke="#E2B07A" stroke-width="4"/><g fill="#E57A5A">${[70, 100, 130, 230, 260, 290].map(x => `<circle cx="${x}" cy="180" r="5"/>`).join("")}</g>
  <path d="M164 290 v-44 a16 16 0 0 1 32 0 v44 z" fill="#B9844F"/>
  ${lmBush(40, 290, 16)}${lmBush(320, 292, 14)}<rect x="0" y="290" width="360" height="90" fill="#D9D2C4"/>`;
}
function lmZica() {
  return `${lmSun(80, 60)}${lmHills(300)}<ellipse cx="180" cy="284" rx="175" ry="26" fill="${LMC.green}"/>
  <rect x="80" y="180" width="160" height="100" fill="#C9473F"/><path d="M74 182 L160 150 L246 182 Z" fill="#8E2F2A"/>
  <rect x="135" y="120" width="50" height="40" fill="#C9473F"/>${lmDome(160, 120, 26, "#8E2F2A")}${lmCross(160, 54, 1)}
  <rect x="246" y="110" width="40" height="170" fill="#C9473F"/><path d="M242 112 L266 76 L290 112 Z" fill="#8E2F2A"/>${lmCross(266, 40, .9)}
  ${lmWin(256, 130, 20, 34, "#F2D7C9")}${lmWin(100, 206, 16, 34, "#F2D7C9")}${lmWin(204, 206, 16, 34, "#F2D7C9")}
  <path d="M146 280 v-40 a14 14 0 0 1 28 0 v40 z" fill="#6E2420"/>
  ${lmTree(40, 280, 1.3, "#3F8A4E")}${lmTree(320, 285, 1, "#3F8A4E")}`;
}
function lmResava() {
  const stal = (x, len, top = true) => top ? `<path d="M${x - 9} 90 L${x} ${90 + len} L${x + 9} 90 Z" fill="#E7B98A"/>` : `<path d="M${x - 11} 300 L${x} ${300 - len} L${x + 11} 300 Z" fill="#D9A574"/>`;
  return `<rect x="0" y="40" width="360" height="300" rx="30" fill="#6D5446"/>
  <path d="M20 340 Q20 70 180 60 Q340 70 340 340 Z" fill="#A9765A"/><path d="M50 340 Q60 110 180 100 Q300 110 310 340 Z" fill="#C99572"/>
  ${[90, 130, 170, 210, 250].map((x, i) => stal(x, 40 + (i % 2) * 34)).join("")}
  ${[80, 120, 175, 230, 280].map((x, i) => stal(x, 40 + ((i + 1) % 2) * 40, false)).join("")}
  <circle cx="180" cy="200" r="40" fill="#FFE7A8" opacity=".35"/><rect x="0" y="300" width="360" height="80" fill="#8A6650"/>`;
}
function lmRomuliana() {
  const col = (x, h) => `<rect x="${x}" y="${300 - h}" width="18" height="${h}" fill="#F0E6D2"/><rect x="${x - 4}" y="${296 - h}" width="26" height="8" fill="#DCCFB5"/><rect x="${x - 4}" y="292" width="26" height="8" fill="#DCCFB5"/>`;
  return `${lmSun(290, 60)}<rect x="0" y="300" width="360" height="80" fill="#E8D9B8"/>
  <path d="M100 300 V200 a50 50 0 0 1 100 0 V300 H180 V210 a30 30 0 0 0 -60 0 V300 Z" fill="#E2CFAE"/>
  ${col(40, 150)}${col(230, 120)}${col(280, 170)}${col(320, 90)}
  <g>${Array.from({ length: 8 }, (_, i) => `<rect x="${30 + i * 38}" y="320" width="30" height="30" fill="${["#C1573F", "#E2B53B", "#5FA8E0", "#6DBB6F"][i % 4]}" opacity=".7"/>`).join("")}</g>
  ${lmBush(20, 300, 14)}`;
}
function lmTara() {
  return `${lmSun(70, 60)}
  <path d="M0 140 Q90 100 180 140 T360 130 V380 H0 Z" fill="#7FB87E"/>
  <path d="M120 380 Q150 260 170 200 L200 200 Q230 260 260 380 Z" fill="${LMC.water}"/>
  <path d="M0 200 L150 190 L160 380 H0 Z" fill="#8E8579"/><path d="M360 200 L210 190 L200 380 H360 Z" fill="#9D9488"/>
  <rect x="120" y="178" width="70" height="10" fill="#9A6B42"/><path d="M124 178 V160 M186 178 V160 M124 162 H186" stroke="#9A6B42" stroke-width="4"/>
  ${lmTree(40, 190, 1.2, "#2F7A44")}${lmTree(75, 182, 1, "#2F7A44")}${lmTree(260, 186, 1.2, "#2F7A44")}${lmTree(300, 190, 1.1, "#2F7A44")}${lmTree(335, 184, 1, "#2F7A44")}`;
}
function lmNis() {
  return `${lmSun(290, 60)}
  <path d="M30 300 V150 h20 v-14 h20 v14 h20 v-14 h20 v14 h20 v-14 h20 v14 h20 v-14 h20 v14 h20 v-14 h20 v14 h20 V300 Z" fill="${LMC.stoneD}"/>
  <path d="M30 180 H330 M30 220 H330 M30 260 H330" stroke="#B39C74" stroke-width="2.5" opacity=".7"/>
  <path d="M140 300 V220 a40 40 0 0 1 80 0 V300 Z" fill="#5C4A38"/><path d="M132 300 V220 a48 48 0 0 1 96 0 V300" stroke="#E8DCC4" stroke-width="6" fill="none"/>
  <path d="M180 136 V100" stroke="#555" stroke-width="4"/><path d="M182 100 h34 v8 h-34 z" fill="#C6363C"/><path d="M182 108 h34 v8 h-34 z" fill="#0C4076"/><path d="M182 116 h34 v8 h-34 z" fill="#fff"/>
  ${lmBush(16, 300, 16)}${lmBush(340, 300, 16)}<rect x="0" y="300" width="360" height="80" fill="#93C98C"/>`;
}
function landmarkSvg(i) {
  const lm = LANDMARKS[i % LANDMARKS.length];
  const clouds = [[60, 120, .9], [250, 40, .8], [150, 90, .6]].map(([x, y, sc]) => lmCloud(x + (i * 37) % 60, y, sc)).join("");
  return `<svg viewBox="0 0 360 380" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
  <defs><linearGradient id="lmsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4FBEF5"/><stop offset="1" stop-color="#CDEBFB"/></linearGradient>
  <filter id="lmgrain" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" stitchTiles="stitch" result="n"/><feColorMatrix in="n" type="matrix" values="0 0 0 0 .35  0 0 0 0 .28  0 0 0 0 .2  0 0 0 .55 0"/></filter></defs>
  <rect width="360" height="380" fill="url(#lmsky)"/>${clouds}${lm.draw()}
  <rect width="360" height="380" filter="url(#lmgrain)" opacity=".35"/></svg>`;
}

/* Gemalte Fassung (Gouache-Look) – wird einmalig zu JPEG-Bildern gerendert (tools/render-landmarks.sh). */
function landmarkPainted(i) {
  const lm = LANDMARKS[i % LANDMARKS.length];
  const clouds = [[60, 120, .9], [250, 40, .8], [150, 90, .6]].map(([x, y, sc]) => lmCloud(x + (i * 37) % 60, y, sc)).join("");
  return `<svg viewBox="0 0 360 380" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="psky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3FB4F2"/><stop offset=".55" stop-color="#7CCBF6"/><stop offset="1" stop-color="#D4EEFC"/></linearGradient>
    <radialGradient id="plight" cx=".25" cy=".15" r=".9"><stop offset="0" stop-color="#FFF6DA" stop-opacity=".45"/><stop offset=".6" stop-color="#FFF6DA" stop-opacity="0"/></radialGradient>
    <radialGradient id="pvig" cx=".5" cy=".45" r=".75"><stop offset=".65" stop-color="#1B2B4A" stop-opacity="0"/><stop offset="1" stop-color="#1B2B4A" stop-opacity=".22"/></radialGradient>
    <!-- leicht unruhige, handgemalte Kanten -->
    <filter id="pwob" x="-3%" y="-3%" width="106%" height="106%">
      <feTurbulence type="fractalNoise" baseFrequency=".045" numOctaves="2" seed="${4 + i}" result="w"/>
      <feDisplacementMap in="SourceGraphic" in2="w" scale="3.2" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
    <!-- Pinselstruktur: helle und dunkle Schlieren -->
    <filter id="pbrushL" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".018 .07" numOctaves="3" seed="${11 + i}"/>
      <feColorMatrix type="matrix" values="0 0 0 0 1  0 0 0 0 .98  0 0 0 0 .92  0 0 0 1.6 -.85"/></filter>
    <filter id="pbrushD" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".02 .08" numOctaves="3" seed="${23 + i}"/>
      <feColorMatrix type="matrix" values="0 0 0 0 .25  0 0 0 0 .2  0 0 0 0 .15  0 0 0 1.5 -.9"/></filter>
    <!-- Papierkorn -->
    <filter id="pgrain" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".95" numOctaves="2" seed="${31 + i}" stitchTiles="stitch"/>
      <feColorMatrix type="matrix" values="0 0 0 0 .4  0 0 0 0 .33  0 0 0 0 .25  0 0 0 .9 -.25"/></filter>
  </defs>
  <g filter="url(#pwob)">
    <rect x="-10" y="-10" width="380" height="400" fill="url(#psky)"/>${clouds}${lm.draw()}
  </g>
  <rect width="360" height="380" filter="url(#pbrushL)" opacity=".55"/>
  <rect width="360" height="380" filter="url(#pbrushD)" opacity=".35" style="mix-blend-mode:multiply"/>
  <rect width="360" height="380" fill="url(#plight)"/>
  <rect width="360" height="380" filter="url(#pgrain)" opacity=".5" style="mix-blend-mode:multiply"/>
  <rect width="360" height="380" fill="url(#pvig)"/>
</svg>`;
}
