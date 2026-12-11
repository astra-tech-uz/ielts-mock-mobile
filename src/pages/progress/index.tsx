import { BandChart, SkillBars, useProgress } from "@/features/progress";
import { kindOf, useRegistrations } from "@/features/sittings";
import { CandidateEmpty, PageHeader, PagePanel, QueryState } from "@/shared/ui";

function Stat({ label, value }: { label: string; value: string | number }) {
  return (
    <PagePanel className="px-4 py-3.5">
      <p className="text-xs font-medium text-muted">{label}</p>
      <p className="mt-0.5 text-2xl font-semibold tracking-tight text-navy tabular-nums">{value}</p>
    </PagePanel>
  );
}

export default function ProgressPage() {
  const registrations = useRegistrations();
  const completed = (registrations.data ?? []).filter(({ status }) => status === "completed");
  const { progress, isLoading, missing } = useProgress(completed);

  const header = <PageHeader title="Progress" description="Your scores so far." />;

  if (registrations.isLoading || registrations.isError || isLoading) {
    return (
      <div className="space-y-5">
        {header}
        <QueryState
          label="Progress"
          variant="cards"
          isLoading={registrations.isLoading || isLoading}
          isError={registrations.isError}
          error={registrations.error}
          onRetry={() => void registrations.refetch()}
        />
      </div>
    );
  }

  if (completed.length === 0) {
    return (
      <div className="space-y-5">
        {header}
        <PagePanel>
          <CandidateEmpty
            scene="results"
            title="No scores yet"
            description="Finish an exam or a practice and your progress shows up here."
          />
        </PagePanel>
      </div>
    );
  }

  const { bands, skills, practice } = progress;
  const exams = completed.filter((registration) => kindOf(registration) === "exam").length;

  return (
    <div className="space-y-5">
      {header}
      {missing > 0 && (
        <p role="status" className="text-sm text-brand-dark">
          Some results could not be loaded, so these numbers are incomplete.
        </p>
      )}

      <div className="grid grid-cols-2 gap-3">
        <Stat label="Latest band" value={bands.at(-1)?.band.toFixed(1) ?? "Pending"} />
        <Stat
          label="Best band"
          value={bands.length > 0 ? Math.max(...bands.map(({ band }) => band)).toFixed(1) : "Pending"}
        />
        <Stat label="Exams finished" value={exams} />
        <Stat label="Practices finished" value={completed.length - exams} />
      </div>

      {bands.length > 0 && (
        <PagePanel className="p-5">
          <BandChart points={bands} />
        </PagePanel>
      )}
      {skills.length > 0 && (
        <PagePanel className="p-5">
          <SkillBars
            title="Average exam band"
            bars={skills.map(({ skill, band }) => ({ skill, percent: (band / 9) * 100, value: band.toFixed(1) }))}
          />
        </PagePanel>
      )}
      {practice.length > 0 && (
        <PagePanel className="p-5">
          <SkillBars
            title="Correct answers in practice"
            bars={practice.map(({ skill, percent, correct, total }) => ({
              skill,
              percent,
              value: `${percent}%`,
              detail: `${correct} of ${total}`,
            }))}
          />
        </PagePanel>
      )}
    </div>
  );
}
