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
  "bg-emerald-500/30",
  "bg-emerald-500/55",
  "bg-emerald-500/80",
  "bg-emerald-500",
];
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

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

  // month label above the first week that starts a new month
  const labels = weeks.map((w, i) => {
    const first = w.find(Boolean);
    if (!first) return "";
    const m = Number(first.date.slice(5, 7)) - 1;
    const prev = i > 0 ? weeks[i - 1].find(Boolean) : null;
    return !prev || Number(prev.date.slice(5, 7)) - 1 !== m ? MONTHS[m] : "";
  });

  return (
    <div className="rounded-xl border border-line bg-card p-4 sm:p-5">
      <p className="mb-3 text-sm font-semibold">Total: {data.total} contributions</p>
      <div
        className="mb-1 grid w-full gap-[2px] text-[10px] text-muted sm:gap-[3px]"
        style={{ gridTemplateColumns: `repeat(${weeks.length}, minmax(0, 1fr))` }}
      >
        {labels.map((l, i) => (
          <span key={i} className="overflow-visible whitespace-nowrap">{i > 0 && i < weeks.length - 2 ? l : ""}</span>
        ))}
      </div>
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
      <div className="mt-3 flex items-center justify-end text-xs text-muted">
        <span className="flex items-center gap-1">
          Less {shades.map((s) => <span key={s} className={`size-[10px] rounded-[2px] ${s}`} />)} More
        </span>
      </div>
    </div>
  );
}
