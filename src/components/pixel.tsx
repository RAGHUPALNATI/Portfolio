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

/* ── Avatar: a pixel-art me. Swap for a real pixel portrait any time. ── */
const AVATAR = [
  ".....hhhhhh.....",
  "...hhhhhhhhhh...",
  "..hhhhhhhhhhhh..",
  "..hhhhhhhhhhhhh.",
  "..hhhshhhhshhh..",
  "..hssssssssssh..",
  ".dhsHHssssHHshd.",
  ".dsswesssswessd.",
  "..ssssssssssss..",
  "..sssssddsssss..",
  "..ssssmmmmssss..",
  "...ssssssssss...",
  ".....dssssd.....",
  "...ccccwwcccc...",
  "..cccccwwccccc..",
  ".cccccccccccccc.",
];

export function Avatar({ className = "size-16" }: { className?: string }) {
  return (
    <div className={`overflow-hidden rounded-2xl bg-[#f6c453] ${className}`}>
      <Pixels
        title="Raghu's pixel avatar"
        rows={AVATAR}
        className="size-full translate-y-[6%] scale-[0.92]"
        palette={{
          h: "#1b1b1f",
          H: "#1b1b1f",
          s: "#c98b5e",
          d: "#a86d46",
          w: "#ffffff",
          e: "#18181b",
          m: "#7a3b2e",
          c: "#3b3bd6",
        }}
      />
    </div>
  );
}

