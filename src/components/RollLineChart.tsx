import { useState, type PointerEvent } from "react";
import type { RollYear } from "../types/dashboard";

// Drawing size in SVG units; the SVG scales to the panel's width
const WIDTH = 320;
const HEIGHT = 140;
const PAD = { top: 22, right: 16, bottom: 22, left: 36 };
const PLOT_W = WIDTH - PAD.left - PAD.right;
const PLOT_H = HEIGHT - PAD.top - PAD.bottom;

/** Round numbers for the y axis (2–4 gridlines) from below the lowest value to above the highest. */
function niceTicks(min: number, max: number): number[] {
  const raw = (max - min) / 2 || 1;
  const power = 10 ** Math.floor(Math.log10(raw));
  const step = [1, 2, 5, 10].map((m) => m * power).find((s) => s >= raw) ?? raw;
  const ticks = [Math.floor(min / step) * step];
  while (ticks.length < 2 || ticks[ticks.length - 1] < max) {
    ticks.push(ticks[ticks.length - 1] + step);
  }
  return ticks;
}

/**
 * Roll every 1 July as a line (one series: no legend). The first and last
 * values are labelled; hovering shows a crosshair with that year's roll.
 * The y axis doesn't start at zero: a line shows change, and zero would flatten it.
 */
export default function RollLineChart({ history }: { history: RollYear[] }) {
  const [hover, setHover] = useState<number | null>(null);

  const rolls = history.map((y) => y.roll);
  const ticks = niceTicks(Math.min(...rolls), Math.max(...rolls));
  const low = ticks[0];
  const high = ticks[ticks.length - 1];

  const x = (i: number) =>
    PAD.left +
    (history.length === 1 ? PLOT_W / 2 : (i * PLOT_W) / (history.length - 1));
  const y = (roll: number) =>
    PAD.top + PLOT_H - ((roll - low) / (high - low || 1)) * PLOT_H;
  const path = history
    .map((p, i) => `${i === 0 ? "M" : "L"}${x(i)},${y(p.roll)}`)
    .join(" ");

  // Pointer position -> the nearest year (the whole plot is the hit target)
  function onMove(event: PointerEvent<SVGSVGElement>) {
    const box = event.currentTarget.getBoundingClientRect();
    const svgX = ((event.clientX - box.left) / box.width) * WIDTH;
    const i = Math.round(((svgX - PAD.left) / PLOT_W) * (history.length - 1));
    setHover(Math.max(0, Math.min(history.length - 1, i)));
  }

  const first = history[0];
  const last = history[history.length - 1];
  // For the first / last point: is the next point in higher?
  const neighbourIsHigher = (i: number) => {
    const next = history[i === 0 ? 1 : history.length - 2];
    return next !== undefined && next.roll > history[i].roll;
  };
  const hovered = hover === null ? null : history[hover];

  return (
    <div className="roll-line">
      <svg
        viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
        role="img"
        aria-label={`Roll from ${first.year} to ${last.year}: ${history
          .map((p) => `${p.year} ${p.roll}`)
          .join(", ")}`}
        onPointerMove={onMove}
        onPointerLeave={() => setHover(null)}
      >
        {/* Recessive gridlines and y labels */}
        {ticks.map((t) => (
          <g key={t}>
            <line
              className="roll-line__grid"
              x1={PAD.left}
              x2={WIDTH - PAD.right}
              y1={y(t)}
              y2={y(t)}
            />
            <text
              className="roll-line__axis"
              x={PAD.left - 6}
              y={y(t)}
              dy="0.32em"
              textAnchor="end"
            >
              {t.toLocaleString("en-NZ")}
            </text>
          </g>
        ))}
        <text
          className="roll-line__axis"
          x={x(0)}
          y={HEIGHT - 4}
          textAnchor="start"
        >
          {first.year}
        </text>
        <text
          className="roll-line__axis"
          x={x(history.length - 1)}
          y={HEIGHT - 4}
          textAnchor="end"
        >
          {last.year}
        </text>

        <path className="roll-line__line" d={path} />

        {/* First and last values, labelled */}
        {hovered === null &&
          [0, history.length - 1].map((i) => (
            <g key={i}>
              <circle
                className="roll-line__dot"
                cx={x(i)}
                cy={y(history[i].roll)}
                r={4}
              />
              <text
                className="roll-line__value"
                x={x(i)}
                // Above the point, or below it when the line comes in from above
                // (so the label doesn't sit on the line)
                y={y(history[i].roll) + (neighbourIsHigher(i) ? 16 : -9)}
                textAnchor={i === 0 ? "start" : "end"}
              >
                {history[i].roll.toLocaleString("en-NZ")}
              </text>
            </g>
          ))}

        {/* Hover: crosshair, dot and that year's value */}
        {hovered !== null && hover !== null && (
          <g>
            <line
              className="roll-line__cross"
              x1={x(hover)}
              x2={x(hover)}
              y1={PAD.top}
              y2={PAD.top + PLOT_H}
            />
            <circle
              className="roll-line__dot"
              cx={x(hover)}
              cy={y(hovered.roll)}
              r={4}
            />
            <text
              className="roll-line__value"
              x={x(hover)}
              y={PAD.top - 8}
              textAnchor={
                hover < history.length / 3
                  ? "start"
                  : hover > (2 * history.length) / 3
                    ? "end"
                    : "middle"
              }
            >
              {hovered.year}: {hovered.roll.toLocaleString("en-NZ")} students
            </text>
          </g>
        )}
      </svg>
    </div>
  );
}
