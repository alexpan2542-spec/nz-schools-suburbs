import type { MapFilters as Filters } from "../types/filters";
import type { SearchResult } from "../types/search";
import SearchBar from "./SearchBar";
import MapFilters from "./MapFilters";
import "./SearchPanel.css";

type SearchPanelProps = {
  filters: Filters;
  onFiltersChange: (filters: Filters) => void;
  onSelect: (result: SearchResult) => void;
};

/** The search card at the top of the left column: header, filter chips and the search bar. */
export default function SearchPanel({
  filters,
  onFiltersChange,
  onSelect,
}: SearchPanelProps) {
  return (
    <section className="search-panel" aria-labelledby="search-panel-title">
      <h1 id="search-panel-title" className="search-panel__title">
        I am new here, I want to know…
      </h1>
      <MapFilters filters={filters} onChange={onFiltersChange} />
      <SearchBar onSelect={onSelect} />
    </section>
  );
}
