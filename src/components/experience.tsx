import Image from "next/image";
import { ChevronDown, Globe } from "lucide-react";
import { experience } from "@/config/site";

export default function Experience() {
  return (
    <div className="divide-y divide-line">
      {experience.map((x, i) => (
        <details key={x.company} open={i === 0} className="group py-3 first:pt-0">
          <summary className="flex cursor-pointer list-none items-center gap-3 [&::-webkit-details-marker]:hidden">
            <Image src={x.logo} alt={`${x.company} logo`} width={40} height={40} className="rounded-lg" />
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-semibold">{x.company}</span>
                {x.website && (
                  <a href={x.website} target="_blank" rel="noreferrer" aria-label={`${x.company} website`} className="text-muted hover:text-fg">
                    <Globe className="size-3.5" />
                  </a>
                )}
                {x.current && (
                  <span className="inline-flex items-center gap-1 rounded-md border border-emerald-500/30 bg-emerald-500/10 px-1.5 py-0.5 text-[11px] text-emerald-600 dark:text-emerald-400">
                    <span className="size-1.5 rounded-full bg-emerald-500" /> Working
                  </span>
                )}
              </div>
              <p className="text-sm text-muted">{x.role}</p>
            </div>
            <div className="hidden text-right text-sm text-muted sm:block">
              <p>{x.when}</p>
              <p>{x.where}</p>
            </div>
            <ChevronDown className="size-4 text-muted transition-transform group-open:rotate-180" />
          </summary>
          <div className="mt-4 pl-[52px]">
            <p className="mb-3 text-sm text-muted sm:hidden">
              {x.when} · {x.where}
            </p>
            <div className="mb-3 flex flex-wrap gap-1.5">
              {x.stack.map((s) => (
                <span key={s} className="rounded-md border border-line bg-card px-2 py-0.5 text-xs">
                  {s}
                </span>
              ))}
            </div>
            <ul className="space-y-2 text-sm leading-relaxed text-muted">
              {x.points.map((p) => (
                <li key={p} className="flex gap-2">
                  <span className="mt-2 size-1 shrink-0 rounded-full bg-muted" />
                  {p}
                </li>
              ))}
            </ul>
          </div>
        </details>
      ))}
    </div>
  );
}
