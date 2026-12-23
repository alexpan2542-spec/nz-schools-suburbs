import InfoTip from "./InfoTip";

type PercentFactProps = {
  /** e.g. 81 for "81%"; above 100 fills the whole bar */
  percent: number;
  /** Decimals to show: 1 for small numbers like 5.4% */
  decimals?: number;
  /** Optional plain words after the number on the same line, e.g. "of students" */
  detail?: string;
  info: string;
  infoLabel: string;
};

/** The school's own percent: a bold blue number and a blue bar filled to it. */
export default function PercentFact({
  percent,
  decimals = 0,
  detail,
  info,
  infoLabel,
}: PercentFactProps) {
  const fill = Math.min(100, Math.max(0, percent));
  return (
    <>
      <span className="percent-line">
        <strong className="percent-headline">
          {percent.toFixed(decimals)}%
        </strong>
        {detail && <span className="percent-detail"> {detail}</span>}
      </span>
      <span className="rank-bar">
        <span className="rank-bar__scale">
          <span className="percent-bar" aria-hidden="true">
            <span className="percent-bar__fill" style={{ width: `${fill}%` }} />
          </span>
        </span>
        <InfoTip info={info} label={infoLabel} />
      </span>
    </>
  );
}
