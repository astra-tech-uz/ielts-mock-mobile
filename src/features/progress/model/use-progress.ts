import { useQueries } from "@tanstack/react-query";
import { resultsQuery } from "@/features/certificates";
import type { Registration } from "@/features/sittings";
import { summarize } from "./progress";

/** Statistics over every completed exam and practice. */
export function useProgress(registrations: Registration[]) {
  return useQueries({
    queries: registrations
      .filter((registration) => registration.status === "completed")
      .map((registration) => resultsQuery(registration.id)),
    combine: (queries) => ({
      isLoading: queries.some((query) => query.isLoading),
      missing: queries.filter((query) => query.isError).length,
      progress: summarize(queries.flatMap((query) => query.data ?? [])),
    }),
  });
}
