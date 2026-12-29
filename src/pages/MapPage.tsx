import { useState } from "react";
import AccountButton from "../components/AccountButton";
import "./MapPage.css";
import DetailPanel from "../components/DetailPanel";
import MapView from "../components/MapView";
import SchoolDetails from "../components/SchoolDetails";
import SearchPanel from "../components/SearchPanel";
import SuburbDetails from "../components/SuburbDetails";
import { DEFAULT_FILTERS } from "../constants/filters";
import type { MapFilters } from "../types/filters";
import type { SearchResult } from "../types/search";

/** What the details panel shows (null = closed) */
type PanelItem = { type: "school" | "suburb"; id: number };

/** The "I am new here" map app (route /schools-suburbs) */
export default function MapPage() {
  // Lives here (not in the search panel) because the map needs it too:
  // the chips alone decide which markers the map draws.
  const [filters, setFilters] = useState<MapFilters>(DEFAULT_FILTERS);

  // Two kinds of action, so two kinds of state:
  // - Search (dropdown): a new round. Clears the map, shows the picked item,
  //   moves the map there.
  // - Map click (a marker): more detail on the same map. Nothing else changes.
  //   A school zone and a suburb outline can show at the same time, so each
  //   has its own state.
  // The panel shows the last thing picked or clicked.
  const [selected, setSelected] = useState<SearchResult | null>(null);
  const [focusedSchoolId, setFocusedSchoolId] = useState<number | null>(null);
  const [focusedSuburbId, setFocusedSuburbId] = useState<number | null>(null);
  const [panel, setPanel] = useState<PanelItem | null>(null);

  // All state changes happen here, in event handlers: one render each, and
  // no useEffect needed to keep the states in step.
  function handleSearchSelect(result: SearchResult) {
    setSelected(result);
    setFocusedSchoolId(null);
    setFocusedSuburbId(null);
    // Schools and suburbs have details; a city has none (yet)
    setPanel(
      result.type === "city" ? null : { type: result.type, id: result.id },
    );
  }

  function handleSchoolClick(schoolId: number) {
    setFocusedSchoolId(schoolId);
    setPanel({ type: "school", id: schoolId });
  }

  function handleSuburbClick(suburbId: number) {
    setFocusedSuburbId(suburbId);
    setPanel({ type: "suburb", id: suburbId });
  }

  // ✕: close the panel and remove the highlight of what it was showing
  function handleClosePanel() {
    if (panel?.type === "school") setFocusedSchoolId(null);
    if (panel?.type === "suburb") setFocusedSuburbId(null);
    setPanel(null);
  }

  return (
    <div className="app">
      {/* React 19 moves <title> into <head> by itself */}
      <title>NZ Schools & Suburbs</title>
      <MapView
        filters={filters}
        selected={selected}
        focusedSchoolId={focusedSchoolId}
        focusedSuburbId={focusedSuburbId}
        onSchoolClick={handleSchoolClick}
        onSuburbClick={handleSuburbClick}
      />
      {/* Like Google Maps: one column on the left, the search card on top and
          the result panel under it (it fills the rest of the height and scrolls) */}
      <div className="side-column">
        <SearchPanel
          filters={filters}
          onFiltersChange={setFilters}
          onSelect={handleSearchSelect}
        />

        {panel && (
          <DetailPanel
            // A new key per item: React starts a fresh panel (scrolled to the top)
            key={`${panel.type}-${panel.id}`}
            label={
              panel.type === "school" ? "School details" : "Suburb details"
            }
            onClose={handleClosePanel}
          >
            {panel.type === "school" ? (
              <SchoolDetails schoolId={panel.id} />
            ) : (
              <SuburbDetails suburbId={panel.id} />
            )}
          </DetailPanel>
        )}
      </div>

      {/* Signed out: Google's sign-in button; signed in: the user's photo */}
      <div className="map-account">
        <AccountButton />
      </div>
    </div>
  );
}
