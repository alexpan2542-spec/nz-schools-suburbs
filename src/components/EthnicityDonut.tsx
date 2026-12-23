import { useState } from "react";
import type { EthnicityShare } from "../types/dashboard";

// Colour follows the group, never its size or rank, so European is the same
// blue at every school. Slots 1–6 of the dataviz reference palette, in the
// Ministry's order; slices are drawn in this order too, so neighbouring
// colours are always the tested (colour-blind safe) neighbours.
const GROUPS: { group: string; colour: string }[] = [
  { group: "european", colour: "#257de0" }, // blue
  { group: "maori", colour: "#f47230" }, // orange
  { group: "pacific", colour: "#00b894" }, // aqua
  { group: "asian", colour: "#f2a600" }, // yellow
  { group: "melaa", colour: "#ee7fac" }, // magenta
  { group: "other", colour: "#008a17" }, // green
];
const FALLBACK = "#9aa0a6";

const SIZE = 160;
const R_OUTER = 76;
const R_INNER = 50;
const C = SIZE / 2;

/** SVG path of one donut slice from angle a0 to a1 (radians, 0 = top, clockwise). */
function slicePath(a0: number, a1: number): string {
  const point = (r: number, a: number) =>
    `${C + r * Math.sin(a)},${C - r * Math.cos(a)}`;
  const large = a1 - a0 > Math.PI ? 1 : 0;
  return [
    `M${point(R_OUTER, a0)}`,
    `A${R_OUTER},${R_OUTER} 0 ${large} 1 ${point(R_OUTER, a1)}`,
    `L${point(R_INNER, a1)}`,
    `A${R_INNER},${R_INNER} 0 ${large} 0 ${point(R_INNER, a0)}`,
    "Z",
  ].join(" ");
}

/**
 * Ethnic mix as a donut. Students can belong to more than one group, so the
 * "% of students" add up to more than 100%. A slice can't show that, so each
 * slice is the group's share of ALL ethnicity answers; the legend keeps the
 * real % of students.
 */
export default function EthnicityDonut({
  shares,
  unit = "students",
}: {
  shares: EthnicityShare[];
  /** What the percents are of: a school's students or a suburb's people */
  unit?: "students" | "people";
}) {
  const [hover, setHover] = useState<string | null>(null);

  const colourOf = (group: string) =>
    GROUPS.find((g) => g.group === group)?.colour ?? FALLBACK;
  const order = (group: string) => {
    const i = GROUPS.findIndex((g) => g.group === group);
    return i === -1 ? GROUPS.length : i;
  };
  const ordered = [...shares]
    .filter((s) => s.students > 0)
    .sort((a, b) => order(a.group) - order(b.group));
  const answers = ordered.reduce((sum, s) => sum + s.students, 0);
  if (answers === 0) return null;

  // Each slice starts where the ones before it end (a single group is drawn
  // as a full ring below: one arc can't make a whole circle)
  const turn = (students: number) => (students / answers) * 2 * Math.PI;
  const slices = ordered.map((s, i) => {
    const a0 = ordered
      .slice(0, i)
      .reduce((sum, prev) => sum + turn(prev.students), 0);
    return { ...s, a0, a1: a0 + turn(s.students) };
  });
  const active = slices.find((s) => s.group === hover) ?? null;

  return (
    <div className="donut">
      <svg
        viewBox={`0 0 ${SIZE} ${SIZE}`}
        className="donut__chart"
        role="img"
        aria-label={`Ethnic mix: ${slices.map((s) => `${s.label} ${s.percent}% of ${unit}`).join(", ")}`}
        onPointerLeave={() => setHover(null)}
      >
        {slices.length === 1 ? (
          <circle
            cx={C}
            cy={C}
            r={(R_OUTER + R_INNER) / 2}
            fill="none"
            stroke={colourOf(slices[0].group)}
            strokeWidth={R_OUTER - R_INNER}
          />
        ) : (
          slices.map((s) => (
            <path
              key={s.group}
              d={slicePath(s.a0, s.a1)}
              fill={colourOf(s.group)}
              className={`donut__slice${hover && hover !== s.group ? " is-faded" : ""}`}
              onPointerEnter={() => setHover(s.group)}
            />
          ))
        )}
        {/* Centre: the hovered group, otherwise a hint */}
        {active ? (
          <>
            <text
              x={C}
              y={C - 8}
              textAnchor="middle"
              className="donut__centre-value"
            >
              {active.percent}%
            </text>
            <text
              x={C}
              y={C + 8}
              textAnchor="middle"
              className="donut__centre-label"
            >
              {/* "Middle Eastern, Latin American and African" doesn't fit */}
              {active.label.length > 14 ? "MELAA" : active.label}
            </text>
            <text
              x={C}
              y={C + 21}
              textAnchor="middle"
              className="donut__centre-label"
            >
              of {unit}
            </text>
          </>
        ) : (
          <text
            x={C}
            y={C + 4}
            textAnchor="middle"
            className="donut__centre-label"
          >
            {answers.toLocaleString("en-NZ")} answers
          </text>
        )}
      </svg>

      <ul className="donut__legend">
        {slices.map((s) => (
          <li
            key={s.group}
            className={hover && hover !== s.group ? "is-faded" : undefined}
            onPointerEnter={() => setHover(s.group)}
            onPointerLeave={() => setHover(null)}
          >
            <i
              className="donut__swatch"
              style={{ background: colourOf(s.group) }}
            />
            <span className="donut__label">{s.label}</span>
            <span className="donut__value">{s.percent}%</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
