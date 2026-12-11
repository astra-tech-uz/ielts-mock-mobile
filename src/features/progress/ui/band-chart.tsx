import { useState } from "react";
import { formatDay } from "@/shared/lib/local-date";
import type { BandPoint } from "../model/progress";

const WIDTH = 320;
const HEIGHT = 168;
const PLOT = { left: 22, right: 304, top: 26, bottom: 140 };

/** Overall band over time. Tapping a point shows its date and band. */
export function BandChart({ points }: { points: BandPoint[] }) {
  const [picked, setPicked] = useState<number | null>(null);
  const last = points.length - 1;
  const active = Math.min(picked ?? last, last);
  const chosen = points[active];

  const bands = points.map((point) => point.band);
  const low = Math.max(0, Math.floor(Math.min(...bands)) - 1);
  const high = Math.min(9, Math.ceil(Math.max(...bands)) + 1);
  const grid = Array.from({ length: high - low + 1 }, (_, index) => low + index);

  const step = (PLOT.right - PLOT.left) / Math.max(1, last);
  const x = (index: number) => (last === 0 ? (PLOT.left + PLOT.right) / 2 : PLOT.left + index * step);
  const y = (band: number) => PLOT.bottom - ((band - low) / (high - low)) * (PLOT.bottom - PLOT.top);
  const line = points.map((point, index) => `${x(index)},${y(point.band)}`).join(" ");

  return (
    <figure>
      <figcaption className="flex items-baseline justify-between gap-3">
        <span className="text-sm font-semibold text-navy">Overall band by exam</span>
        <span aria-live="polite" className="text-xs text-muted tabular-nums">
          {formatDay(chosen.date)}
        </span>
      </figcaption>
      <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} className="mt-2 w-full" role="group" aria-label="Overall band by exam">
        {grid.map((band) => (
          <g key={band}>
            <line x1={PLOT.left} x2={PLOT.right} y1={y(band)} y2={y(band)} className="stroke-hairline" />
            <text x={0} y={y(band) + 4} className="fill-muted text-[11px] tabular-nums">
              {band}
            </text>
          </g>
        ))}
        {last > 0 && (
          <polyline points={line} fill="none" strokeWidth={2} strokeLinejoin="round" className="stroke-navy" />
        )}
        {points.map((point, index) => (
          <g
            key={point.id}
            role="button"
            tabIndex={0}
            aria-label={`${formatDay(point.date)}: band ${point.band.toFixed(1)}`}
            className="cursor-pointer outline-none focus-visible:[&>circle]:stroke-brand"
            onClick={() => setPicked(index)}
            onFocus={() => setPicked(index)}
          >
            <rect
              x={x(index) - Math.min(24, step / 2)}
              width={Math.min(48, step)}
              height={HEIGHT}
              fill="transparent"
            />
            <circle
              cx={x(index)}
              cy={y(point.band)}
              r={index === active ? 6 : 4}
              strokeWidth={2}
              className="fill-navy stroke-surface"
            />
          </g>
        ))}
        <text
          x={x(active)}
          y={y(chosen.band) - 12}
          textAnchor="middle"
          className="pointer-events-none fill-navy text-[13px] font-bold tabular-nums"
        >
          {chosen.band.toFixed(1)}
        </text>
        {last > 0 && (
          <g className="fill-muted text-[11px]">
            <text x={PLOT.left} y={HEIGHT - 6}>
              {formatDay(points[0].date)}
            </text>
            <text x={PLOT.right + 14} y={HEIGHT - 6} textAnchor="end">
              {formatDay(points[last].date)}
            </text>
          </g>
        )}
      </svg>
    </figure>
  );
}
