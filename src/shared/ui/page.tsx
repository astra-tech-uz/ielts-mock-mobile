import type { ComponentProps, ReactNode } from "react";
import { getErrorMessage, isApiError } from "@/shared/api";
import { StatusScreen } from "./status-screen";
import { MockitoLoader } from "./mockito-loader";
import { Button } from "./button";

/** Consistent page heading with an optional right-aligned primary action. */
export function PageHeader({
  title,
  description,
  actions,
  className = "",
}: {
  title: string;
  description?: ReactNode;
  actions?: ReactNode;
  className?: string;
}) {
  return (
    <header className={`flex flex-wrap items-start justify-between gap-4 ${className}`}>
      <div className="min-w-0">
        <h1 className="text-2xl font-semibold tracking-tight text-navy">{title}</h1>
        {description && <div className="mt-1 max-w-3xl text-sm text-muted">{description}</div>}
      </div>
      {actions && <div className="flex shrink-0 items-center gap-2">{actions}</div>}
    </header>
  );
}

/** One border-led surface for lists, tables, and focused tools. */
export function PagePanel({
  /** 28px inner padding (20px below sm) — panels that hold forms. */
  padded = false,
  className = "",
  ...rest
}: ComponentProps<"div"> & { padded?: boolean }) {
  return (
    <div
      className={`overflow-hidden rounded-2xl border border-hairline bg-surface shadow-[0_1px_2px_rgba(11,22,48,0.04)] ${
        padded ? "p-5 sm:p-7" : ""
      } ${className}`}
      {...rest}
    />
  );
}

/** Skeleton shapes matched to what is loading — a generic two-bar skeleton
 *  read as "something is coming", never as "this list". */
export type SkeletonVariant = "stack" | "table" | "rows" | "cards" | "detail";

function SkeletonRows({ rows, widths }: { rows: number; widths: string[] }) {
  return (
    <>
      {Array.from({ length: rows }, (_, i) => (
        <div key={i} aria-hidden className="flex items-center gap-4 px-5 py-3">
          <div className={`h-3.5 rounded bg-line ${widths[i % widths.length]}`} />
          <div className="ml-auto h-3.5 w-16 rounded bg-line/70" />
        </div>
      ))}
    </>
  );
}

function SkeletonFor({ variant, label }: { variant: SkeletonVariant; label: string }) {
  if (variant === "table") {
    // Header row + rows, the shape of every operational table.
    return (
      <div aria-hidden className="space-y-0">
        <div className="flex skeleton gap-4 border-b border-line bg-canvas px-5 py-2.5">
          {[32, 24, 10, 10].map((w, i) => (
            <div key={i} className="h-3 rounded bg-line/70" style={{ width: `${w}%` }} />
          ))}
        </div>
        <SkeletonRows rows={6} widths={["w-2/5", "w-1/3", "w-1/2", "w-2/5"]} />
      </div>
    );
  }
  if (variant === "rows") {
    // Two-line rows only, for a table whose real header is already on screen.
    return (
      <div aria-hidden>
        {["w-56", "w-44", "w-64", "w-48"].map((width) => (
          <div key={width} className="flex items-center gap-4 border-t border-adm-hair px-5 py-3.5">
            <div className="flex-1 space-y-2">
              <div className={`adm-skel h-3.5 max-w-full ${width}`} />
              <div className="adm-skel h-3 w-32" />
            </div>
            <div className="adm-skel h-3.5 w-1/4" />
          </div>
        ))}
      </div>
    );
  }
  if (variant === "cards") {
    // Card grid, the shape of the libraries and dashboards.
    return (
      <div aria-hidden className="grid gap-4 p-5 sm:grid-cols-2">
        {Array.from({ length: 4 }, (_, i) => (
          <div key={i} className="skeleton space-y-2.5 rounded-lg border border-line bg-surface p-4">
            <div className="h-4 w-2/3 rounded bg-line" />
            <div className="h-3 w-1/3 rounded bg-line/70" />
            <div className="h-3 w-1/2 rounded bg-line/50" />
          </div>
        ))}
      </div>
    );
  }
  if (variant === "detail") {
    // A header block plus stacked fields, the shape of a detail page.
    return (
      <div aria-hidden className="skeleton space-y-5 p-5">
        <div className="space-y-2">
          <div className="h-6 w-1/2 rounded bg-line" />
          <div className="h-3 w-1/3 rounded bg-line/70" />
        </div>
        {Array.from({ length: 3 }, (_, i) => (
          <div key={i} className="space-y-1.5">
            <div className="h-3 w-24 rounded bg-line/70" />
            <div className={`h-9 rounded border border-line bg-surface ${["w-full", "w-2/3", "w-3/4"][i]}`} />
          </div>
        ))}
      </div>
    );
  }
  // "stack" — the original generic shape, kept for focused panels.
  return (
    <div aria-hidden className="skeleton space-y-3 p-5">
      <div className="h-4 w-2/5 rounded bg-line" />
      <div className="h-3 w-4/5 rounded bg-line/70" />
      <span className="sr-only">{`Loading ${label.toLowerCase()}`}</span>
    </div>
  );
}

/**
 * A skeleton on its own, for loads that are not a QueryState (a whole page,
 * a panel inside a dialog). `delayed` keeps it invisible for the first
 * ~200ms, so fast loads show nothing instead of a flash.
 */
export function PageSkeleton({
  variant = "detail",
  label = "Content",
  delayed = false,
  header = false,
  className = "",
}: {
  variant?: SkeletonVariant;
  label?: string;
  delayed?: boolean;
  /** Add a page-title placeholder above the panel. */
  header?: boolean;
  className?: string;
}) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={`${delayed ? "appear-late" : ""} ${className}`}
    >
      <span className="sr-only">{`Loading ${label.toLowerCase()}`}</span>
      {header && (
        <div aria-hidden className="skeleton mb-6 space-y-2">
          <div className="h-7 w-56 rounded bg-line" />
          <div className="h-3.5 w-80 max-w-full rounded bg-line/70" />
        </div>
      )}
      <div className="overflow-hidden rounded-2xl border border-hairline bg-surface">
        <SkeletonFor variant={variant} label={label} />
      </div>
    </div>
  );
}

/** A few quiet text bars, for inline loads inside cards and dialogs. */
export function SkeletonLines({
  lines = 2,
  label = "Content",
  className = "",
}: {
  lines?: number;
  label?: string;
  className?: string;
}) {
  const widths = ["w-2/5", "w-4/5", "w-3/5", "w-1/2"];
  return (
    <div role="status" aria-live="polite" className={`skeleton space-y-2.5 ${className}`}>
      <span className="sr-only">{`Loading ${label.toLowerCase()}`}</span>
      {Array.from({ length: lines }, (_, i) => (
        <div
          key={i}
          aria-hidden
          className={`h-3.5 rounded bg-line ${i ? "opacity-70" : ""} ${widths[i % widths.length]}`}
        />
      ))}
    </div>
  );
}

/** Shared loading and failure presentation for server-backed page content. */
export function QueryState({
  isLoading,
  isError,
  error,
  onRetry,
  label = "Content",
  variant = "stack",
  className = "",
}: {
  isLoading: boolean;
  isError: boolean;
  error?: unknown;
  onRetry?: () => void;
  label?: string;
  /** Match the skeleton to the surface shape so loading looks like the page. */
  variant?: SkeletonVariant;
  className?: string;
}) {
  if (isLoading) {
    return (
      <div
        // role="status" so assistive technology is told the content is
        // arriving; aria-label on a bare div is not reliably announced.
        role="status"
        aria-live="polite"
        className={className}
      >
        <span className="sr-only">{`Loading ${label.toLowerCase()}`}</span>
        <SkeletonFor variant={variant} label={label} />
      </div>
    );
  }

  // A 404 is not a failure to retry: the thing is gone, or the link is old.
  if (isError && isApiError(error) && error.httpStatus === 404) {
    return (
      <div className={className}>
        <StatusScreen
          compact
          eyebrow="Not found"
          title={`This ${label.toLowerCase()} no longer exists`}
          description="It may have been removed, or the link you followed is out of date."
        />
      </div>
    );
  }

  if (isError) {
    return (
      <div role="alert" className={`px-5 py-5 ${className}`}>
        <p className="text-sm font-semibold text-navy">{label} could not be loaded</p>
        <p className="mt-1 text-sm text-muted">{getErrorMessage(error)}</p>
        {onRetry && (
          <Button type="button" variant="secondary" className="mt-3" onClick={onRetry}>
            Try again
          </Button>
        )}
      </div>
    );
  }

  return null;
}

/**
 * The boot screen shown while the auth state machine resolves on a cold
 * load. The bare spinner it replaces read as "is it broken?" on a blank
 * canvas: the brand mark anchors the wait and makes the delay feel
 * intentional. Purely presentational — it never handles input.
 */
export function BootSplash() {
  // The brand loader: the glass fills and is sipped while the app starts.
  return <MockitoLoader />;
}
