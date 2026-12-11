import { dayOf, formatDay, localToday } from "@/shared/lib/local-date";
import type { ExamSession, Registration, Sitting, SittingKind } from "./types";

export function kindOf({ examSession }: Registration): SittingKind {
  return examSession?.testVersion?.kind ?? examSession?.kind ?? "exam";
}

/** The center's name for it, or "Academic practice". */
export function titleOf(registration: Registration): string {
  const session = registration.examSession;
  const type = session?.moduleType === "general_training" ? "General Training" : "Academic";
  return session?.name ?? `${type} ${kindOf(registration)}`;
}

/** Newest first; on one day, the latest assigned first. */
export function byNewest(a: Registration, b: Registration): number {
  return (
    (b.examSession?.examDate ?? "").localeCompare(a.examSession?.examDate ?? "") ||
    b.createdAt.localeCompare(a.createdAt)
  );
}

/** What can still be taken: exams before practices, started first, then by date. */
export function upcoming(registrations: Registration[], today = localToday()): Sitting[] {
  return registrations
    .filter((registration): registration is Sitting => {
      const session = registration.examSession;
      if (!session || session.status === "completed" || session.status === "cancelled") return false;
      if (registration.status === "in_progress") return true;
      if (registration.status !== "registered") return false;
      return dayOf(session.entryClosesDay ?? session.examDate) >= today;
    })
    .sort(
      (a, b) =>
        Number(kindOf(b) === "exam") - Number(kindOf(a) === "exam") ||
        Number(b.status === "in_progress") - Number(a.status === "in_progress") ||
        a.examSession.examDate.localeCompare(b.examSession.examDate),
    );
}

/** "Today", "Tomorrow", "In 5 days", or "Open now" once the exam day passed. */
export function countdown(session: ExamSession, today = localToday()): string {
  const days = Math.round((Date.parse(dayOf(session.examDate)) - Date.parse(today)) / 86_400_000);
  if (days < 0) return "Open now";
  if (days === 0) return "Today";
  return days === 1 ? "Tomorrow" : `In ${days} days`;
}

/** When a sitting may be started, if its center limits that. */
export function entryDays({ entryOpensDay, entryClosesDay }: ExamSession): string | null {
  if (entryOpensDay && entryClosesDay) {
    return entryOpensDay === entryClosesDay
      ? `Entry on ${formatDay(entryOpensDay)}`
      : `Entry ${formatDay(entryOpensDay)} to ${formatDay(entryClosesDay)}`;
  }
  if (entryOpensDay) return `Entry from ${formatDay(entryOpensDay)}`;
  return entryClosesDay ? `Entry until ${formatDay(entryClosesDay)}` : null;
}
