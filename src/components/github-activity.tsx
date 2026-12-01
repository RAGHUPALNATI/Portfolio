import { cacheLife } from "next/cache";
import { site } from "@/config/site";

type Day = { date: string; count: number; level: 0 | 1 | 2 | 3 | 4 };

async function load(): Promise<{ total: number; days: Day[] } | null> {
  "use cache";
  cacheLife("hours"); // graph refreshes a few times a day
  try {
    const res = await fetch(
      `https://github-contributions-api.jogruber.de/v4/${site.socials.githubUser}?y=last`,
    );
    if (!res.ok) return null;
    const data = await res.json();
    const days: Day[] = data.contributions ?? [];
    if (!days.length) return null;
    return { total: data.total?.lastYear ?? days.reduce((s, d) => s + d.count, 0), days };
  } catch {
    return null;
  }
}

const shades = [
  "bg-line",
  "bg-accent/30",
  "bg-accent/55",
  "bg-accent/80",
  "bg-accent",
];

export default async function GitHubActivity() {
  const data = await load();
  if (!data) return null; // hide quietly if GitHub data can't be fetched

  // split into week columns (GitHub weeks start on Sunday)
  const weeks: (Day | null)[][] = [];
  const firstDow = new Date(data.days[0].date + "T00:00:00").getDay();
  let week: (Day | null)[] = Array(firstDow).fill(null);
  for (const d of data.days) {
    week.push(d);
    if (week.length === 7) { weeks.push(week); week = []; }
  }
  if (week.length) weeks.push(week);

  return (
    <div className="rounded-2xl border border-line bg-card p-5">
      <div
        className="grid w-full gap-[2px] sm:gap-[3px]"
        style={{ gridTemplateColumns: `repeat(${weeks.length}, minmax(0, 1fr))` }}
      >
        {weeks.map((w, i) => (
          <div key={i} className="flex flex-col gap-[2px] sm:gap-[3px]">
            {Array.from({ length: 7 }, (_, j) => {
              const d = w[j];
              return d ? (
                <div
                  key={j}
                  title={`${d.count} contribution${d.count === 1 ? "" : "s"} on ${d.date}`}
                  className={`aspect-square w-full rounded-[2px] ${shades[d.level]}`}
                />
              ) : (
                <div key={j} className="aspect-square w-full" />
              );
            })}
          </div>
        ))}
      </div>
      <div className="mt-3 flex items-center justify-between text-xs text-muted">
        <span>
          <strong className="text-fg">{data.total}</strong> contributions in the last year
        </span>
        <span className="flex items-center gap-1">
          Less {shades.map((s) => <span key={s} className={`size-[10px] rounded-[2px] ${s}`} />)} More
        </span>
      </div>
    </div>
  );
}
