import { PageHeader, PagePanel } from "@/shared/ui";
import { BandCalculator } from "./band-calculator";

const PARTS = [
  {
    name: "Listening",
    length: "About 30 minutes, 40 questions",
    about: "Four recordings, each played once.",
    tip: "Read the next questions before each recording starts. Spelling counts.",
  },
  {
    name: "Reading",
    length: "60 minutes, 40 questions",
    about: "Academic has three long texts. General Training has three sections of shorter ones.",
    tip: "Spend about 20 minutes on each part, and answer every question: wrong answers lose nothing.",
  },
  {
    name: "Writing",
    length: "60 minutes, 2 tasks",
    about: "Task 1 needs at least 150 words and Task 2 at least 250.",
    tip: "Task 2 is worth twice as much, so give it about 40 minutes.",
  },
  {
    name: "Speaking",
    length: "11 to 14 minutes, 3 parts",
    about: "A conversation with an examiner: about you, a short talk, then a discussion.",
    tip: "Explain your answers. Stopping after yes or no shows the examiner little.",
  },
];

const BANDS = [
  ["9", "Expert"],
  ["8", "Very good"],
  ["7", "Good"],
  ["6", "Competent"],
  ["5", "Modest"],
  ["4", "Limited"],
];

export default function GuidePage() {
  return (
    <div className="space-y-5">
      <PageHeader title="IELTS guide" description="How the test works and how it is scored." />

      <BandCalculator />

      <PagePanel className="divide-y divide-hairline">
        {PARTS.map((part) => (
          <section key={part.name} className="px-5 py-4">
            <h2 className="text-base font-semibold text-navy">{part.name}</h2>
            <p className="text-xs font-medium text-muted">{part.length}</p>
            <p className="mt-2 text-sm text-ink">{part.about}</p>
            <p className="mt-1 text-sm text-muted">{part.tip}</p>
          </section>
        ))}
      </PagePanel>

      <PagePanel className="p-5">
        <h2 className="text-base font-semibold text-navy">What the bands mean</h2>
        <dl className="mt-3 divide-y divide-hairline text-sm">
          {BANDS.map(([band, meaning]) => (
            <div key={band} className="flex items-center gap-4 py-2.5">
              <dt className="w-6 text-lg font-semibold text-navy tabular-nums">{band}</dt>
              <dd className="text-ink">{meaning} user of English</dd>
            </div>
          ))}
        </dl>
      </PagePanel>
    </div>
  );
}
