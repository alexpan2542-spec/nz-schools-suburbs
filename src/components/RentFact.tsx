import type { RentPremium } from "../types/dashboard";
import { RENT_INFO, signedPercent } from "../utils/schoolFacts";
import InfoTip from "./InfoTip";

// The bar runs from −20% to +20%: 90% of schools are between −7% and +12%.
// Bigger differences fill their half; the headline still shows the real number.
const BAR_LIMIT = 20;

/**
 * 3-bed rent inside the zone vs outside: one bar with 0 in the middle. The fill
 * grows right when rent is higher inside, left when it is lower.
 */
export default function RentFact({ premium }: { premium: RentPremium }) {
  const percent = premium.percent ?? 0;
  // Dearer inside = families pay to live in the zone (a popular school): green.
  // Cheaper inside: red. The same green and red as the Equity Index bar.
  const tone = percent > 0 ? "up" : percent < 0 ? "down" : "even";
  const half = (50 * Math.min(BAR_LIMIT, Math.abs(percent))) / BAR_LIMIT;
  const fill =
    percent >= 0
      ? { left: "50%", width: `${half}%` }
      : { left: `${50 - half}%`, width: `${half}%` };

  return (
    <>
      <span className="percent-line">
        <strong className={`rent-headline rent-headline--${tone}`}>
          {signedPercent(percent)}
        </strong>
        <span className="percent-detail">
          {" "}
          · ${premium.inside_rent} inside vs ${premium.outside_rent} outside
        </span>
      </span>
      <span className="rank-bar">
        <span className="rank-bar__scale">
          <span className="diverging-bar" aria-hidden="true">
            <span
              className={`diverging-bar__fill diverging-bar__fill--${tone}`}
              style={fill}
            />
            <span className="diverging-bar__zero" />
          </span>
          <span
            className="rank-bar__ends rank-bar__ends--three"
            aria-hidden="true"
          >
            <span>Cheaper inside</span>
            <span>0</span>
            <span>Dearer inside</span>
          </span>
        </span>
        <InfoTip info={RENT_INFO} label="What does the rent difference mean?" />
      </span>
    </>
  );
}
