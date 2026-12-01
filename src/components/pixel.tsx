// Tiny pixel-art renderer: each string is a row, each character a pixel colour key.
export function Pixels({
  rows,
  palette,
  className,
  title,
}: {
  rows: string[];
  palette: Record<string, string>;
  className?: string;
  title?: string;
}) {
  const w = Math.max(...rows.map((r) => r.length));
  const h = rows.length;
  return (
    <svg
      viewBox={`0 0 ${w} ${h}`}
      shapeRendering="crispEdges"
      className={className}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
    >
      {title && <title>{title}</title>}
      {rows.flatMap((row, y) =>
        [...row].map((ch, x) =>
          palette[ch] ? <rect key={`${x}-${y}`} x={x} y={y} width={1.02} height={1.02} fill={palette[ch]} /> : null,
        ),
      )}
    </svg>
  );
}

/* ── Avatar: pixel-art portrait of Raghu (fluffy black hair, beard, white shirt),
   drawn from the GitHub profile photo in the style of the sleek-portfolio avatar. ── */

// shirt rows widen towards the bottom; placket down the middle with buttons
function shirtRow(hw: number, button: boolean, vNeck = false) {
  let s = "";
  for (let x = 0; x < 32; x++) {
    const l = 16 - hw;
    const r = 15 + hw;
    if (x < l || x > r) s += ".";
    else if (x === l || x === r) s += "K";
    else if (x === l + 1 || x === r - 1) s += "w";
    else if (vNeck && (x === 15 || x === 16)) s += "K";
    else if (x === 15) s += "w";
    else if (x === 16 && button) s += "b";
    else s += "W";
  }
  return s;
}

const AVATAR = [
  "................................",
  "................................",
  "..........K..KK..K..K...........",
  ".........KhK.KHK.KHKKhK.........",
  "........KHHhKHHHhKHHHhHK........",
  ".......KHHHHHhHHHHHHhHHHK.......",
  "......KHHhHHHHHHHhHHHHHHHK......",
  ".....KHHHHHHhHHHHHHHHhHHHHK.....",
  ".....KHHhHHHHHHHHhHHHHHHhHK.....",
  ".....KHHHHHhHHHHHHHHHHHhHHK.....",
  ".....KHHHHHHHHHHHHHHHHHHHHK.....",
  ".....KHH" + "HHSSSHHSSSSHHSHH" + "HHK.....",
  ".....KHH" + "HSSBBBSSSSBBBSSH" + "HHK.....",
  "......KH" + "HSSSSSSSSSSSSSSH" + "HK......",
  ".......K" + "HSSKKKSSSSKKKSSH" + "K.......",
  ".......K" + "SSSEPESSSSEPESSS" + "K.......",
  ".......K" + "sSSSSSSsSSSSSSSs" + "K.......",
  ".......K" + "sSSSSSSssSSSSSSs" + "K.......",
  "........" + "KSSSSSSSSSSSSSSK" + "........",
  "........" + "KSSSSDDDDDDSSSSK" + "........",
  "........" + "KSSSSSMMMMSSSSSK" + "........",
  "........" + "KsSSSSSDDSSSSSsK" + "........",
  "........." + "KsDSSDDDDSSDsK" + ".........",
  ".........." + "KDDDDDDDDDDK" + "..........",
  "..........." + "KKDDDDDDKK" + "...........",
  "............." + "KssssK" + ".............",
  "..........KKWWKssKWWKK..........",
  "......KKKWWWWWKssKWWWWWKKK......",
  shirtRow(12, false, true),
  shirtRow(13, true),
  shirtRow(14, false),
  shirtRow(15, true),
];

export function Avatar({ className = "size-16" }: { className?: string }) {
  return (
    <div className={`overflow-hidden rounded-2xl bg-[#f6c453] ${className}`}>
      <Pixels
        title="Raghu's pixel avatar"
        rows={AVATAR}
        className="size-full"
        palette={{
          K: "#0d0b0a", // outline
          H: "#211915", // hair
          h: "#4a3830", // hair highlight
          B: "#1f1612", // brows
          D: "#4a2c1d", // light beard + moustache
          S: "#a9693f", // skin
          s: "#8a522f", // skin shadow
          E: "#efe9df", // eye white
          P: "#2a160c", // pupil
          M: "#6b2f22", // mouth
          W: "#f4f4f2", // shirt
          w: "#c8ccd3", // shirt shadow
          b: "#9aa0a8", // button
        }}
      />
    </div>
  );
}

