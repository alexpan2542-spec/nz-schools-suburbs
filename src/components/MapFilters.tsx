import type { ReactNode } from "react";
import { SCHOOL_FILTERS } from "../constants/filters";
import type { MapFilters as Filters, SchoolFilterId } from "../types/filters";
import "./MapFilters.css";

type MapFiltersProps = {
  filters: Filters;
  onChange: (filters: Filters) => void;
};

/**
 * One row of chips that filter the map: the kinds of school, and the suburbs
 * (any mix). The chips are real <input type="checkbox"> elements (hidden visually, not
 * removed), so keyboard and screen readers work.
 */
export default function MapFilters({ filters, onChange }: MapFiltersProps) {
  function toggleSchool(id: SchoolFilterId) {
    const schools = filters.schools.includes(id)
      ? filters.schools.filter((s) => s !== id)
      : [...filters.schools, id];
    onChange({ ...filters, schools });
  }

  return (
    <fieldset className="map-filters">
      <legend className="visually-hidden">What to show on the map</legend>
      {SCHOOL_FILTERS.map((school) => (
        <Chip
          key={school.id}
          checked={filters.schools.includes(school.id)}
          hint={school.hint}
          onToggle={() => toggleSchool(school.id)}
        >
          {school.label}
        </Chip>
      ))}
      <Chip
        checked={filters.suburbs}
        hint="Suburbs: typical weekly rent for a 3-bedroom house"
        onToggle={() => onChange({ ...filters, suburbs: !filters.suburbs })}
      >
        Suburbs
      </Chip>
    </fieldset>
  );
}

type ChipProps = {
  checked: boolean;
  /** Shown when the mouse is over the chip */
  hint?: string;
  onToggle: () => void;
  children: ReactNode;
};

/** A checkbox that looks like a chip: blue when checked (no tick icon, so
    four chips fit in one row) */
function Chip({ checked, hint, onToggle, children }: ChipProps) {
  return (
    <label className={`chip${checked ? " chip--checked" : ""}`} title={hint}>
      <input
        type="checkbox"
        className="visually-hidden"
        checked={checked}
        onChange={onToggle}
      />
      {children}
    </label>
  );
}
