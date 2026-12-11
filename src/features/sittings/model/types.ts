export type SittingKind = "exam" | "practice";

export interface ExamSession {
  id: string;
  /** A calendar day, "YYYY-MM-DD". */
  examDate: string;
  name: string | null;
  location: string | null;
  moduleType: "academic" | "general_training";
  status: "scheduled" | "in_progress" | "completed" | "cancelled";
  flowConfig: { step: "listening" | "break" | "reading" | "writing"; duration_min: number }[];
  kind?: SittingKind;
  /** False: the center shares scores only. */
  showAnswers: boolean;
  testVersion?: { kind: SittingKind };
  /** Days a candidate may start, inclusive. Null on both: any day. */
  entryOpensDay: string | null;
  entryClosesDay: string | null;
}

export interface Registration {
  id: string;
  status: "registered" | "in_progress" | "completed" | "cancelled";
  createdAt: string;
  examSession?: ExamSession;
}

/** A registration whose sitting is known. */
export type Sitting = Registration & { examSession: ExamSession };
