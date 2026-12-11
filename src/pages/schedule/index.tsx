import { countdown, entryDays, kindOf, titleOf, upcoming, useRegistrations, type Sitting } from "@/features/sittings";
import { formatDay } from "@/shared/lib/local-date";
import { Badge, CandidateEmpty, PageHeader, PagePanel, QueryState } from "@/shared/ui";

function SittingRow({ sitting }: { sitting: Sitting }) {
  const session = sitting.examSession;
  const started = sitting.status === "in_progress";
  const entry = entryDays(session);
  const parts = session.flowConfig
    .filter(({ step }) => step !== "break")
    .map(({ step, duration_min }) => (duration_min ? `${step} ${duration_min} min` : step));

  return (
    <li className="px-5 py-4">
      <div className="flex items-start justify-between gap-3">
        <h3 className="min-w-0 font-semibold break-words text-navy">{titleOf(sitting)}</h3>
        <Badge tone={started ? "brand" : "navy"} className="shrink-0 normal-case">
          {started ? "In progress" : countdown(session)}
        </Badge>
      </div>
      <p className="mt-1 text-sm text-ink">
        {formatDay(session.examDate, "full")}
        {session.location && `, ${session.location}`}
      </p>
      <p className="mt-1 text-sm text-muted first-letter:uppercase">{parts.join(", ")}</p>
      {entry && <p className="mt-1 text-xs text-muted">{entry}</p>}
    </li>
  );
}

function Group({ title, sittings }: { title: string; sittings: Sitting[] }) {
  if (sittings.length === 0) return null;
  return (
    <section className="space-y-2">
      <h2 className="text-sm font-semibold text-muted">{title}</h2>
      <PagePanel>
        <ul className="divide-y divide-hairline">
          {sittings.map((sitting) => (
            <SittingRow key={sitting.id} sitting={sitting} />
          ))}
        </ul>
      </PagePanel>
    </section>
  );
}

export default function SchedulePage() {
  const { data, isLoading, isError, error, refetch } = useRegistrations();
  const sittings = upcoming(data ?? []);

  return (
    <div className="space-y-5">
      <PageHeader title="Schedule" description="You take exams and practices on a computer, not in this app." />
      <QueryState
        label="Schedule"
        isLoading={isLoading}
        isError={isError}
        error={error}
        onRetry={() => void refetch()}
      />
      {data && sittings.length === 0 && (
        <PagePanel>
          <CandidateEmpty
            scene="calendar"
            title="Nothing is scheduled"
            description="Your exam center adds your next exam or practice here."
          />
        </PagePanel>
      )}
      <Group title="Exams" sittings={sittings.filter((sitting) => kindOf(sitting) === "exam")} />
      <Group title="Practices" sittings={sittings.filter((sitting) => kindOf(sitting) === "practice")} />
    </div>
  );
}
