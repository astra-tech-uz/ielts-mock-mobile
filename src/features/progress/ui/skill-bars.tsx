interface SkillBar {
  skill: string;
  /** Bar length, 0 to 100. */
  percent: number;
  value: string;
  detail?: string;
}

export function SkillBars({ title, bars }: { title: string; bars: SkillBar[] }) {
  return (
    <section>
      <h2 className="text-sm font-semibold text-navy">{title}</h2>
      <ul className="mt-4 space-y-4">
        {bars.map((bar) => (
          <li key={bar.skill}>
            <div className="flex items-baseline justify-between gap-3 text-sm">
              <span className="text-ink capitalize">{bar.skill}</span>
              <span className="text-muted tabular-nums">
                {bar.detail && <span className="mr-2 text-xs">{bar.detail}</span>}
                <span className="font-semibold text-navy">{bar.value}</span>
              </span>
            </div>
            <div aria-hidden className="mt-1.5 h-2 overflow-hidden rounded-full bg-navy/[0.08]">
              <div className="h-full rounded-full bg-navy" style={{ width: `${bar.percent}%` }} />
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
