import { stackNames, type Skill } from "@/config/site";

// logos that are black — flipped to white in dark mode so they stay visible
const darkLogos = new Set(["nextjs", "vercel", "github"]);

export function SkillChip({ skill, size = "md" }: { skill: Skill; size?: "sm" | "md" }) {
  const sm = size === "sm";
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border border-line bg-card shadow-[0_1px_0_var(--line)] transition-transform hover:-translate-y-0.5 ${
        sm ? "px-2 py-0.5 text-[11px]" : "px-2.5 py-1 text-xs"
      }`}
    >
      {skill.icon ? (
        // eslint-disable-next-line @next/next/no-img-element -- tiny local SVG logos
        <img
          src={`/skills/${skill.icon}.svg`}
          alt=""
          width={sm ? 12 : 14}
          height={sm ? 12 : 14}
          className={`${sm ? "size-3" : "size-3.5"} ${darkLogos.has(skill.icon) ? "dark:invert" : ""}`}
          loading="lazy"
        />
      ) : (
        <span className="size-1.5 rounded-full bg-accent" />
      )}
      {skill.name}
    </span>
  );
}

// chips for a list of icon keys (project / experience stacks)
export function StackChips({ stack, size = "sm" }: { stack: string[]; size?: "sm" | "md" }) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {stack.map((k) => (
        <SkillChip key={k} skill={{ name: stackNames[k] ?? k, icon: k }} size={size} />
      ))}
    </div>
  );
}
