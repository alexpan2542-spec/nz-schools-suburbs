import { Fragment } from "react";
import { useSuburbRent } from "../hooks/useSuburbRent";
import type { Bedrooms, RentRow } from "../types/rent";
import {
  bedroomsLabel,
  dwellingLabel,
  quarterLabel,
} from "../utils/rentLabels";
import SuburbFacts from "./SuburbFacts";
import "./SuburbDetails.css";

type SuburbDetailsProps = {
  suburbId: number;
};

// Every dwelling type lists every size, so a missing one shows "Not enough data"
// instead of disappearing (and the list keeps the same shape everywhere)
const BEDROOMS: Bedrooms[] = ["1", "2", "3", "4", "5+", "all"];

/** Rows of the same dwelling type, in the order the API sent them. */
function groupByDwelling(rows: RentRow[]): [string, RentRow[]][] {
  const groups = new Map<string, RentRow[]>(); // a Map keeps the insertion order
  for (const row of rows) {
    groups.set(row.dwelling_type, [
      ...(groups.get(row.dwelling_type) ?? []),
      row,
    ]);
  }
  return [...groups.entries()];
}

/**
 * The suburb part of the details panel: its name, "Summary" (who lives
 * there, 2023 Census) and a rent table by dwelling type and bedrooms. Shows whatever rows the API sends: the source
 * of the figures is the backend's business.
 */
export default function SuburbDetails({ suburbId }: SuburbDetailsProps) {
  const state = useSuburbRent(suburbId);

  if (state.status === "loading" || state.status === "idle") {
    return <p className="details__message">Loading…</p>;
  }
  if (state.status === "error") {
    return (
      <p className="details__message">
        Couldn't load this suburb. Please try again.
      </p>
    );
  }

  const { suburb, source, rows, profile } = state.rent;
  // Rows can come from different quarters (each row shows its own); the note
  // under the table names the newest one.
  const newest = rows.reduce(
    (max, r) => (r.quarter > max ? r.quarter : max),
    "",
  );

  return (
    <>
      <h2 className="details__title">{suburb.name}</h2>
      {suburb.town_city && (
        <p className="details__subtitle">{suburb.town_city}</p>
      )}

      {profile && <SuburbFacts profile={profile} />}

      <h3 className="details__section-title">Typical weekly rent</h3>
      {rows.length === 0 ? (
        <p className="details__message">
          No rent figures for this suburb in the last 12 months.
        </p>
      ) : (
        <table className="rent-table">
          <tbody>
            {groupByDwelling(rows).map(([dwelling, group]) => (
              <Fragment key={dwelling}>
                <tr>
                  <th
                    colSpan={2}
                    scope="colgroup"
                    className="rent-table__group"
                  >
                    {dwellingLabel(dwelling)}
                  </th>
                </tr>
                {BEDROOMS.map((bedrooms) => {
                  const row = group.find((r) => r.bedrooms === bedrooms);
                  return (
                    <tr key={bedrooms}>
                      <th scope="row" className="rent-table__bedrooms">
                        {bedroomsLabel(bedrooms)}
                      </th>
                      <td className="rent-table__rent">
                        {row ? (
                          <>
                            <strong>${row.median}</strong>
                            {row.lower_quartile !== null &&
                              row.upper_quartile !== null &&
                              row.lower_quartile !== row.upper_quartile && (
                                <span className="rent-table__range">
                                  {" "}
                                  ${row.lower_quartile}–${row.upper_quartile}
                                </span>
                              )}
                            <span className="rent-table__flags">
                              {quarterLabel(row.quarter)}
                              {row.bond_count !== null &&
                                ` · ${row.bond_count} bonds`}
                              {row.small_sample && (
                                <span className="rent-table__few">
                                  {" "}
                                  · few bonds
                                </span>
                              )}
                            </span>
                          </>
                        ) : (
                          <>
                            <span className="rent-table__none">
                              Not enough data
                            </span>
                            <span className="rent-table__flags">
                              No figure in the last 12 months
                            </span>
                          </>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </Fragment>
            ))}
          </tbody>
        </table>
      )}

      <p className="details__note">
        {source.note} Figures from{" "}
        {newest ? quarterLabel(newest) : "the last 12 months"}; the range is
        what the middle half of tenants pay.{" "}
        {source.url ? (
          <a href={source.url} target="_blank" rel="noreferrer">
            {source.publisher}
          </a>
        ) : (
          source.publisher
        )}
        .
      </p>
    </>
  );
}
