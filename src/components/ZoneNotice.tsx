import type { SchoolDetail } from "../types/schools";
import "./ZoneNotice.css";

type ZoneNoticeProps = {
  /** The school's details, or null while they are loading / if they failed */
  school: SchoolDetail | null;
  /** How many zone polygons are drawn on the map */
  zoneCount: number;
};

/**
 * The message at the bottom of the map about the picked school's zone.
 * Wording follows the product rules in PLAN.md: zones are approximate, and
 * we always point people to the school to confirm.
 */
export default function ZoneNotice({ school, zoneCount }: ZoneNoticeProps) {
  // Zones on the map: the "approximate" warning must always be shown
  if (zoneCount > 0) {
    return (
      <p className="zone-notice" role="status">
        Zone boundaries are approximate. Confirm your address with the school
        <SchoolLink school={school} />.
      </p>
    );
  }

  // No polygons: wait for the details, so we can say exactly why
  if (school === null) return null;

  if (school.zone_status === "no_zone") {
    return (
      <p className="zone-notice" role="status">
        <strong>No zone: open enrolment.</strong> Any child can apply to this
        school
        <SchoolLink school={school} />.
      </p>
    );
  }

  if (school.zone_status === "written_only") {
    return (
      <p className="zone-notice" role="status">
        <strong>Zone described in writing only.</strong> Check the school's
        website for the streets in the zone
        <SchoolLink school={school} />.
      </p>
    );
  }

  // "zoned" but no polygons came back (should not happen; the data may be mid-update)
  return null;
}

/** " (school website)" link, or nothing if MoE has no website for the school. */
function SchoolLink({ school }: { school: SchoolDetail | null }) {
  if (!school?.website) return null;
  // MoE sometimes leaves out "http://"; without it, the browser would treat the
  // link as a path on our own site.
  const href = /^https?:\/\//i.test(school.website)
    ? school.website
    : `https://${school.website}`;
  return (
    <>
      {" "}
      (
      <a href={href} target="_blank" rel="noreferrer">
        school website
      </a>
      )
    </>
  );
}
