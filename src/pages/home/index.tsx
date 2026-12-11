import type { ReactNode } from "react";
import { Link } from "react-router";
import { useCandidateResults } from "@/features/certificates";
import {
  byNewest,
  countdown,
  kindOf,
  titleOf,
  upcoming,
  useRegistrations,
  type Registration,
  type Sitting,
} from "@/features/sittings";
import { ROUTES } from "@/shared/config";
import { dayOf, formatDay, localToday } from "@/shared/lib/local-date";
import { PageHeader, PagePanel, QueryState, SkeletonLines } from "@/shared/ui";
import { ExamScoreChips, PracticeScoreGrid } from "@/widgets/result-scores";
import { MockyCard, type MockyState } from "./mocky-card";

function NextSitting({ sitting }: { sitting: Sitting }) {
  const session = sitting.examSession;
  const started = sitting.status === "in_progress";
  return (
    <Link
      to={ROUTES.schedule}
      className="on-dark relative block overflow-hidden rounded-3xl bg-navy px-6 py-6 text-white active:bg-navy-light"
    >
      <span
        aria-hidden
        className="pointer-events-none absolute -top-24 -right-16 size-64 rounded-full bg-white/[0.06] blur-2xl"
      />
      <p className="relative flex items-center gap-2 text-sm font-medium text-white/70">
        <span aria-hidden className="size-1.5 rounded-full bg-brand" />
        {started ? `Your ${kindOf(sitting)} is in progress` : `Your next ${kindOf(sitting)}`}
      </p>
      <p className="relative mt-3 text-3xl font-semibold tracking-tight">
        {started ? "Finish on a computer" : countdown(session)}
      </p>
      <p className="relative mt-3 line-clamp-2 text-sm font-medium">{titleOf(sitting)}</p>
      <p className="relative mt-0.5 text-sm text-white/70">
        {formatDay(session.examDate, "full")}
        {session.location && `, ${session.location}`}
      </p>
    </Link>
  );
}

function LatestResult({ registration }: { registration: Registration }) {
  const results = useCandidateResults(registration.id);
  const isPractice = kindOf(registration) === "practice";
  const scores = results.data?.sectionScores ?? [];
  const modules = results.data?.modules ?? [];

  let content: ReactNode;
  if (results.isLoading) {
    content = <SkeletonLines lines={2} label="Latest result" />;
  } else if (results.isError) {
    content = <p className="text-sm text-muted">This result could not be loaded.</p>;
  } else if (isPractice ? modules.length === 0 : scores.length === 0) {
    content = <p className="text-sm text-muted">Waiting to be graded.</p>;
  } else if (isPractice) {
    content = <PracticeScoreGrid modules={modules} />;
  } else {
    content = (
      <ExamScoreChips
        bands={new Map(scores.map(({ module, band }) => [module, band]))}
        overall={results.data?.overallBand ?? null}
      />
    );
  }

  return (
    <PagePanel className="p-5">
      <div className="mb-4 flex items-baseline justify-between gap-3">
        <h2 className="text-base font-semibold text-navy">Latest result</h2>
        <Link to={ROUTES.results} className="-my-3 py-3 text-sm font-semibold text-navy underline underline-offset-4">
          All results
        </Link>
      </div>
      {content}
    </PagePanel>
  );
}

function mockyState(next: Sitting | undefined, hasResults: boolean): MockyState {
  if (next && kindOf(next) === "practice") return "practice";
  if (next?.status === "in_progress") return "in_progress";
  if (next) return dayOf(next.examSession.examDate) === localToday() ? "today" : "upcoming";
  return hasResults ? "done" : "idle";
}

export default function HomePage() {
  const { data, isLoading, isError, error, refetch } = useRegistrations();
  const next = upcoming(data ?? [])[0];
  const latest = (data ?? []).filter(({ status }) => status === "completed").sort(byNewest)[0];

  return (
    <div className="space-y-5">
      <PageHeader title="Home" />
      <QueryState label="Home" isLoading={isLoading} isError={isError} error={error} onRetry={() => void refetch()} />
      {data && (
        <>
          {next ? (
            <NextSitting sitting={next} />
          ) : (
            <PagePanel className="px-5 py-4">
              <p className="text-sm font-semibold text-navy">No exam is scheduled</p>
              <p className="mt-1 text-sm text-muted">Your exam center adds your next one here.</p>
            </PagePanel>
          )}
          {latest && <LatestResult registration={latest} />}
          <MockyCard state={mockyState(next, Boolean(latest))} />
          <Link
            to={ROUTES.guide}
            className="flex min-h-14 items-center justify-between rounded-2xl border border-hairline bg-surface px-5 py-4 active:bg-canvas"
          >
            <span>
              <span className="block text-sm font-semibold text-navy">IELTS guide</span>
              <span className="mt-0.5 block text-sm text-muted">Test format, tips and a band calculator</span>
            </span>
            <span aria-hidden className="text-lg text-muted">
              →
            </span>
          </Link>
        </>
      )}
    </div>
  );
}
