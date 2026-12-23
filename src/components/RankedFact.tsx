import { rankColour } from "../utils/schoolFacts";
import InfoTip from "./InfoTip";

type RankedFactProps = {
  /** Bold, coloured line, e.g. "451 · better than 56%" */
  headline: string;
  /** Where the school sits among the others: 0 = lowest number, 100 = highest */
  position: number;
  /** Which end is green: low numbers (Equity Index) or high numbers (income) */
  scale?: "lowIsGood" | "highIsGood";
  /** Words under the two ends of the bar: [low end, high end] */
  ends: [string, string];
  info: string;
  infoLabel: string;
};

/**
 * A number with its place among all schools: a green ↔ red bar with a marker
 * (low numbers on the left), a headline in the same colour, and an info icon.
 */
export default function RankedFact({
  headline,
  position,
  scale = "lowIsGood",
  ends,
  info,
  infoLabel,
}: RankedFactProps) {
  const at = Math.min(100, Math.max(0, position));
  // rankColour runs green (0) → red (100); flip it when high numbers are good
  const colour = rankColour(scale === "lowIsGood" ? at : 100 - at);
  return (
    <>
      <strong className="rank-headline" style={{ color: colour }}>
        {headline}
      </strong>
      <span className="rank-bar">
        <span className="rank-bar__scale">
          <span
            className={`rank-bar__track rank-bar__track--${scale}`}
            aria-hidden="true"
          >
            <span
              className="rank-bar__marker"
              style={{ left: `calc(${at}% - ${(at / 100) * 4}px)` }}
            />
          </span>
          <span className="rank-bar__ends" aria-hidden="true">
            <span>{ends[0]}</span>
            <span>{ends[1]}</span>
          </span>
        </span>
        <InfoTip info={info} label={infoLabel} />
      </span>
    </>
  );
}
