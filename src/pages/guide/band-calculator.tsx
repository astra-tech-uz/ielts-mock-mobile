import { useState } from "react";
import { PagePanel } from "@/shared/ui";

const SKILLS = ["Listening", "Reading", "Writing", "Speaking"];
const BANDS = Array.from({ length: 19 }, (_, index) => index / 2);

/** IELTS averages the four skills and rounds to the nearest half band, quarters up. */
function overallBand(bands: number[]): number {
  return Math.round((bands.reduce((total, band) => total + band, 0) / bands.length) * 2) / 2;
}

export function BandCalculator() {
  const [bands, setBands] = useState([6.5, 6.5, 6, 6]);

  return (
    <PagePanel className="p-5">
      <h2 className="text-base font-semibold text-navy">Overall band calculator</h2>
      <p className="mt-1 text-sm text-muted">Pick a band for each skill.</p>
      <div className="mt-4 grid grid-cols-2 gap-3">
        {SKILLS.map((skill, index) => (
          <label key={skill} className="text-sm font-medium text-ink">
            {skill}
            <select
              value={bands[index]}
              onChange={(event) => setBands(bands.with(index, Number(event.target.value)))}
              className="mt-1 block min-h-11 w-full rounded-xl border border-line-strong bg-surface px-3 text-base text-navy tabular-nums"
            >
              {BANDS.map((band) => (
                <option key={band} value={band}>
                  {band.toFixed(1)}
                </option>
              ))}
            </select>
          </label>
        ))}
      </div>
      <p aria-live="polite" className="mt-4 flex items-center justify-between rounded-xl bg-navy px-4 py-3 text-white">
        <span className="text-sm font-medium">Overall</span>
        <span className="text-2xl font-semibold tabular-nums">{overallBand(bands).toFixed(1)}</span>
      </p>
    </PagePanel>
  );
}
