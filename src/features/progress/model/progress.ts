import type { CandidateResults } from "@/entities/certificate";

const SKILLS = ["listening", "reading", "writing", "speaking"] as const;
type Skill = (typeof SKILLS)[number];

export interface BandPoint {
  id: string;
  date: string;
  band: number;
}

export interface Progress {
  /** Overall bands of graded exams, oldest first. */
  bands: BandPoint[];
  /** Average exam band per skill. */
  skills: { skill: Skill; band: number }[];
  /** Share of practice questions answered correctly, per skill. */
  practice: { skill: Skill; percent: number; correct: number; total: number }[];
}

export function summarize(results: CandidateResults[]): Progress {
  const exams = results.filter((result) => result.assessmentMode === "exam");
  const modules = results.flatMap((result) => result.modules ?? []);

  return {
    bands: exams
      .flatMap((exam) =>
        exam.overallBand !== null && exam.examDate
          ? [{ id: exam.registrationId, date: exam.examDate, band: Number(exam.overallBand) }]
          : [],
      )
      .sort((a, b) => a.date.localeCompare(b.date)),
    skills: SKILLS.flatMap((skill) => {
      const bands = exams.flatMap((exam) =>
        exam.sectionScores.filter((score) => score.module === skill).map((score) => Number(score.band)),
      );
      return bands.length > 0 ? [{ skill, band: sum(bands) / bands.length }] : [];
    }),
    practice: SKILLS.flatMap((skill) => {
      const counted = modules.filter((module) => module.module === skill && module.total);
      const total = sum(counted.map((module) => module.total ?? 0));
      const correct = sum(counted.map((module) => module.rawScore ?? 0));
      return total > 0 ? [{ skill, percent: Math.round((correct / total) * 100), correct, total }] : [];
    }),
  };
}

function sum(values: number[]): number {
  return values.reduce((total, value) => total + value, 0);
}
