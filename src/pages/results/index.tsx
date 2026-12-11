import { Link } from "react-router";
import {
  useCandidateResults,
  useCertificate,
  CertificateButton,
} from "@/features/certificates";
import {
  ExamScoreChips,
  PracticeScoreGrid,
  isFullyScored,
} from "@/widgets/result-scores";
import { ROUTES } from "@/shared/config";
import { formatDay } from "@/shared/lib/local-date";
import { getErrorMessage } from "@/shared/api";
import { Badge, CandidateEmpty, CardBody, PagePanel, QueryState, SkeletonLines } from "@/shared/ui";
import { byNewest, kindOf, titleOf, useRegistrations, type Registration } from "@/features/sittings";

function ReviewAnswersLink({ registrationId }: { registrationId: string }) {
  return (
    <Link
      to={ROUTES.answers(registrationId)}
      className="inline-flex min-h-11 items-center rounded-xl px-4 text-sm font-semibold text-navy ring-1 ring-inset ring-line hover:bg-canvas hover:ring-line-strong/60 active:scale-[0.98]"
    >
      Review answers
    </Link>
  );
}

/** A completed practice: the modules it contained. A practice has no overall band and no certificate. */
function PracticeResultRow({ registration }: { registration: Registration }) {
  const results = useCandidateResults(registration.id);
  const session = registration.examSession;
  const modules = results.data?.modules ?? [];

  return (
    <article className="rise-in overflow-hidden rounded-2xl border border-hairline bg-surface shadow-[0_1px_2px_rgba(11,22,48,0.04)]">
      <CardBody className="space-y-5 px-5 py-5 sm:px-7 sm:py-6">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <h2 className="text-base font-semibold tracking-tight text-navy">
            {titleOf(registration)}
          </h2>
          <span className="text-sm text-muted">
            {session && formatDay(session.examDate)}
          </span>
          {session?.location && (
            <span className="text-sm text-muted">{session.location}</span>
          )}
        </div>

        {results.isLoading ? (
          <SkeletonLines lines={3} label="Results" />
        ) : results.isError ? (
          <p role="status" className="text-sm text-brand-dark">
            Results could not be loaded. Try again later.
          </p>
        ) : (
          <PracticeScoreGrid modules={modules} />
        )}

        {session?.showAnswers !== false && (
          <div className="border-t border-hairline pt-5">
            <ReviewAnswersLink registrationId={registration.id} />
          </div>
        )}
      </CardBody>
    </article>
  );
}

/** A completed exam: the four IELTS bands, the overall, and certification. */
function ExamResultRow({ registration }: { registration: Registration }) {
  const results = useCandidateResults(registration.id);
  const session = registration.examSession;
  const scores = results.data?.sectionScores ?? [];
  const byModule = new Map(scores.map((s) => [s.module, s.band]));
  const overall = results.data?.overallBand ?? null;
  const fullyScored =
    results.data?.certificateEligible === true &&
    isFullyScored(byModule, overall);
  // "Certified" and the PDF actions used to follow from the bands alone, so a
  // candidate saw them before (or without) any certificate being issued, and
  // Download then failed. They now follow the certificate itself.
  const certificate = useCertificate(registration.id, fullyScored);
  const readyForCertificate = fullyScored && Boolean(certificate.data);

  return (
    <article className="rise-in overflow-hidden rounded-2xl border border-hairline bg-surface shadow-[0_1px_2px_rgba(11,22,48,0.04)]">
      <CardBody className="space-y-5 px-5 py-5 sm:px-7 sm:py-6">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <h2 className="text-base font-semibold tracking-tight text-navy">
            {titleOf(registration)}
          </h2>
          <span className="text-sm text-muted">
            {session && formatDay(session.examDate)}
          </span>
          {session?.location && (
            <span className="text-sm text-muted">{session.location}</span>
          )}
          {readyForCertificate && (
            <Badge tone="navy" className="ml-auto normal-case">
              Certified
            </Badge>
          )}
        </div>

        {results.isLoading ? (
          <SkeletonLines lines={3} label="Results" />
        ) : results.isError ? (
          <p role="status" className="text-sm text-brand-dark">
            Results could not be loaded. Try again later.
          </p>
        ) : scores.length === 0 ? (
          <p className="text-sm text-muted">
            Awaiting grading. Bands appear here as the exam team completes each
            component.
          </p>
        ) : (
          <ExamScoreChips bands={byModule} overall={overall} />
        )}

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-hairline pt-5">
          {registration.examSession?.showAnswers !== false && (
            <ReviewAnswersLink registrationId={registration.id} />
          )}
          {fullyScored && !certificate.isLoading && !certificate.data && (
            <p className="text-xs text-muted">
              Your certificate has not been issued yet.
            </p>
          )}
          {readyForCertificate && (
            <CertificateButton registrationId={registration.id} />
          )}
        </div>
      </CardBody>
    </article>
  );
}

export default function CandidateResultsPage() {
  const { data, isLoading, isError, error, refetch } = useRegistrations();
  // Practices are included: a practice result is a real result, and this is
  // where a candidate looks for it. They are scored differently and are never
  // certified, which each row states rather than leaving to be inferred from a
  // missing button.
  const registrations = (data ?? []).filter(
    (registration) => registration.status === "completed",
  );

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-semibold tracking-tight text-navy">Results</h1>
        <p className="text-sm text-muted">
          {`Your exam bands and practice scores.`}
        </p>
      </header>

      {isLoading && (
        <QueryState label="Results" variant="cards" isLoading isError={false} />
      )}
      {isError && (
        <div
          role="alert"
          className="rounded-2xl border border-hairline border-l-4 border-l-brand bg-surface px-5 py-4"
        >
          <p className="text-sm font-semibold text-navy">
            Results could not be loaded
          </p>
          <p className="mt-1 text-sm text-muted">{getErrorMessage(error)}</p>
          <button
            type="button"
            onClick={() => void refetch()}
            className="mt-3 min-h-11 rounded-xl px-4 text-sm font-semibold text-navy ring-1 ring-inset ring-line hover:bg-canvas"
          >
            Try again
          </button>
        </div>
      )}
      {!isLoading && !isError && registrations.length === 0 && (
        <PagePanel>
          <CandidateEmpty
            scene="results"
            title="Your results will show up here"
            description="Finish an exam or a practice and your scores arrive here, band by band, as soon as they are marked."
          />
        </PagePanel>
      )}
      {registrations
        .slice()
        // Newest first, so a freshly finished sitting is at the top.
        .sort(byNewest)
        .map((registration) =>
          kindOf(registration) === "practice" ? (
            <PracticeResultRow
              key={registration.id}
              registration={registration}
            />
          ) : (
            <ExamResultRow key={registration.id} registration={registration} />
          ),
        )}
    </div>
  );
}
