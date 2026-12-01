// Generates the pixel-art avatar (40x40) and the site icon from simple shapes.
// Run: node scripts/make-avatar.mjs  --  writes src/components/avatar-data.ts and src/app/icon.svg
import fs from "node:fs";

const N = 40;
const g = Array.from({ length: N }, () => Array(N).fill("."));
const set = (x, y, c) => {
  if (x >= 0 && y >= 0 && x < N && y < N) g[y][x] = c;
};
const get = (x, y) => (x >= 0 && y >= 0 && x < N && y < N ? g[y][x] : ".");

// seeded random so the hair looks the same every run
let seed = 7;
const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);

const CX = 19.5;

// ------ shirt + shoulders ------
for (let y = 31; y < N; y++) {
  const hw = Math.min(20, 9 + (y - 31) * 1.9);
  for (let x = 0; x < N; x++) {
    const d = Math.abs(x + 0.5 - 20);
    if (d <= hw) set(x, y, d > hw - 2 ? "w" : "W");
  }
}
// folds where the arms meet the chest
for (let y = 35; y < N; y++) {
  set(8 + Math.floor((y - 35) * 0.4), y, "w");
  set(31 - Math.floor((y - 35) * 0.4), y, "w");
}
// placket and buttons
for (let y = 34; y < N; y++) set(20, y, "w");
set(21, 35, "b");
set(21, 38, "b");

// ------ neck ------
for (let y = 25; y < 33; y++) for (let x = 16; x < 24; x++) set(x, y, y < 28 ? "s" : "S");
// open collar: skin V
for (let y = 31; y < 35; y++) {
  const hw = (35 - y) * 0.9;
  for (let x = 0; x < N; x++) if (Math.abs(x + 0.5 - 20) < hw) set(x, y, "S");
}
// collar flaps (white with a grey edge)
const collar = [
  [15, 29], [14, 30], [14, 31], [13, 32], [14, 33], [15, 33], [16, 34], [17, 34],
];
for (const [x, y] of collar) {
  set(x, y, "W");
  set(39 - x, y, "W");
}
for (const [x, y] of [[16, 30], [16, 31], [17, 32], [18, 33], [18, 34]]) {
  set(x, y, "W");
  set(39 - x, y, "W");
}
for (const [x, y] of [[17, 30], [17, 31], [18, 32], [19, 33], [19, 34]]) {
  set(x, y, "w");
  set(39 - x, y, "w");
}
// no stray skin pixels under the collar flaps
for (let y = 32; y < 35; y++)
  for (let x = 0; x < N; x++) if (get(x, y) === "S" && Math.abs(x + 0.5 - 20) >= 2.5) set(x, y, "W");

// ------ ears ------
for (const ex of [10.5, 28.5])
  for (let y = 15; y < 23; y++)
    for (let x = 8; x < 32; x++)
      if (((x + 0.5 - ex) / 1.7) ** 2 + ((y + 0.5 - 18.5) / 2.6) ** 2 <= 1) set(x, y, "s");

// ------ head ------
const inHead = (x, y) => {
  const py = y + 0.5;
  let rx = 8.6;
  if (py > 22) rx = 8.6 - (py - 22) * 0.62;
  return rx > 0 && ((x + 0.5 - CX) / rx) ** 2 + ((py - 17) / 11) ** 2 <= 1 && py > 7;
};
for (let y = 6; y < 30; y++)
  for (let x = 8; x < 32; x++)
    if (inHead(x, y)) {
      const right = x + 0.5 - CX;
      let c = "S";
      if (right > 5.5) c = "s"; // shadow side
      if (right < -6.2 && y > 15 && y < 22) c = "L"; // lit cheek edge
      set(x, y, c);
    }
// shadow under the jaw on the neck
for (let x = 16; x < 24; x++) if (get(x, 28) === "s" || get(x, 28) === "S") set(x, 28, "d");

// ------ face ------
// eyes (4x2): upper lid, white, pupil with a catch-light, under-eye shadow
for (const ex of [13, 23]) {
  for (let x = ex; x <= ex + 3; x++) set(x, 16, "K");
  ["E", "Q", "P", "E"].forEach((c, i) => set(ex + i, 17, c));
  ["E", "P", "I", "E"].forEach((c, i) => set(ex + i, 18, c));
  for (let x = ex; x <= ex + 3; x++) set(x, 19, "s");
}
// nose
for (let y = 19; y < 21; y++) set(20, y, "s");
set(19, 19, "L");
set(19, 20, "L");
set(18, 21, "s");
set(19, 21, "n");
set(20, 21, "n");
set(21, 21, "s");
// moustache, mouth
for (let x = 16; x <= 23; x++) set(x, 23, x === 16 || x === 23 ? "s" : "D");
for (let x = 17; x <= 22; x++) set(x, 24, "M");
for (let x = 18; x <= 21; x++) set(x, 25, "m");
// light beard along the jaw and the chin
for (let y = 22; y < 30; y++)
  for (let x = 8; x < 32; x++) {
    if (!inHead(x, y)) continue;
    const edge = !inHead(x - 1, y) || !inHead(x + 1, y) || !inHead(x, y + 1) || !inHead(x - 1, y + 1) || !inHead(x + 1, y + 1);
    const chin = y >= 26 && Math.abs(x + 0.5 - CX) < 4;
    if (edge && y >= 23) set(x, y, "D");
    else if (chin) set(x, y, (x + y) % 3 === 0 ? "s" : "D");
  }

// ------ hair: fluffy curly clumps over the top ------
const hairMask = (x, y) => {
  const px = x + 0.5;
  const py = y + 0.5;
  // cap over the head
  if (((px - CX) / 10.2) ** 2 + ((py - 11) / 7.5) ** 2 <= 1 && py < 13.2) return true;
  // sideburns
  if (py < 17 && (px < 11.8 || px > 27.2) && ((px - CX) / 10) ** 2 + ((py - 12) / 8) ** 2 <= 1) return true;
  return false;
};
for (let y = 0; y < 20; y++) for (let x = 0; x < N; x++) if (hairMask(x, y)) set(x, y, "H");

const clumps = [];
for (let i = 0; i < 34; i++) {
  const a = Math.PI + rnd() * Math.PI; // upper half
  const r = 0.55 + rnd() * 0.5;
  clumps.push({
    cx: CX + Math.cos(a) * 10 * r,
    cy: 10 + Math.sin(a) * 7.5 * r,
    rad: 2 + rnd() * 1.6,
  });
}
// a few tufts falling on the forehead
clumps.push({ cx: 14, cy: 11.8, rad: 1.9 }, { cx: 22.5, cy: 12, rad: 2 }, { cx: 18, cy: 11.5, rad: 1.8 });
clumps.sort((a, b) => a.cy - b.cy);
for (const c of clumps)
  for (let y = 0; y < 20; y++)
    for (let x = 0; x < N; x++) {
      const dx = x + 0.5 - c.cx;
      const dy = y + 0.5 - c.cy;
      if (dx * dx + dy * dy > c.rad * c.rad) continue;
      const t = (dx + dy) / c.rad;
      set(x, y, t < -0.75 ? "h" : t > 0.55 ? "G" : "H");
    }

// brows (after the hair so tufts don't cover them)
for (const [x, y] of [[13, 15], [14, 14], [15, 14], [16, 14], [17, 14]]) {
  set(x, y, "B");
  set(39 - x, y, "B");
}
for (const [x, y] of [[14, 15], [15, 15], [16, 15], [17, 15]]) {
  set(x, y, "S");
  set(39 - x, y, "S");
}

// ------ outline: every empty pixel touching the figure ------
const filled = (x, y) => get(x, y) !== "." && get(x, y) !== "O";
for (let y = 0; y < N; y++)
  for (let x = 0; x < N; x++)
    if (get(x, y) === "." && (filled(x - 1, y) || filled(x + 1, y) || filled(x, y - 1) || filled(x, y + 1))) set(x, y, "O");
for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) if (g[y][x] === "O") g[y][x] = "K";

// ------ output ------
const palette = {
  K: "#0d0b0a", // outline / lids
  H: "#241a16", // hair
  h: "#4d3a31", // hair highlight
  G: "#120d0b", // hair shadow
  B: "#1d1411", // brows
  D: "#4a2c1d", // beard + moustache
  S: "#a8683e", // skin
  L: "#c07e4f", // skin light
  s: "#8a5230", // skin shadow
  d: "#6e3f24", // deep shadow under jaw
  n: "#5e321d", // nostrils
  E: "#efe9df", // eye white
  I: "#5a3018", // iris
  P: "#160b06", // pupil
  Q: "#ffffff", // catch-light
  M: "#5c271b", // mouth
  m: "#8d4632", // lower lip
  W: "#f4f4f2", // shirt
  w: "#c4c8d0", // shirt shadow
  b: "#8f959e", // buttons
};
const rows = g.map((r) => r.join(""));

fs.writeFileSync(
  "src/components/avatar-data.ts",
  `// Generated by scripts/make-avatar.mjs -- edit the script, not this file.\n` +
    `export const AVATAR_ROWS = ${JSON.stringify(rows, null, 2)};\n\n` +
    `export const AVATAR_PALETTE: Record<string, string> = ${JSON.stringify(palette, null, 2)};\n`,
);

// site icon: the head, cropped to a square, no background
const crop = { x: 4, y: 0, size: 32 };
let rects = "";
for (let y = crop.y; y < crop.y + crop.size; y++)
  for (let x = crop.x; x < crop.x + crop.size; x++) {
    const c = palette[rows[y][x]];
    if (c) rects += `<rect x="${x - crop.x}" y="${y - crop.y}" width="1" height="1" fill="${c}"/>`;
  }
fs.writeFileSync(
  "src/app/icon.svg",
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${crop.size} ${crop.size}" shape-rendering="crispEdges">${rects}</svg>\n`,
);
console.log(rows.join("\n"));
