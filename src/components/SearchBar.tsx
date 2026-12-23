import {
  useMemo,
  useRef,
  useState,
  type FormEvent,
  type KeyboardEvent,
} from "react";
import { useSearchIndex } from "../hooks/useSearchIndex";
import { GROUP_LIMITS } from "../constants/search";
import { filterSearchIndex } from "../utils/filterSearchIndex";
import { toDropdownGroups } from "../utils/toDropdownGroups";
import type { SearchResult } from "../types/search";
import { LISTBOX_ID, optionId } from "../constants/searchIds";
import SearchDropdown from "./SearchDropdown";
import "./SearchBar.css";

type SearchBarProps = {
  onSelect: (result: SearchResult) => void;
};

export default function SearchBar({ onSelect }: SearchBarProps) {
  const search = useSearchIndex();
  const inputRef = useRef<HTMLInputElement>(null);

  // The only state: what is typed, whether the list is open, which row is highlighted
  const [query, setQuery] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);

  // Results are *calculated* from the index and the query, not stored in state:
  // storing them too would give two copies that can disagree.
  const groups = useMemo(
    () =>
      search.status === "ready"
        ? toDropdownGroups(filterSearchIndex(search.index, query, GROUP_LIMITS))
        : [],
    [search, query],
  );

  // One flat list across all groups, so ↑/↓ can move from "Places" to "Schools"
  const flat = useMemo<SearchResult[]>(
    () => groups.flatMap((g) => g.items),
    [groups],
  );

  const hasQuery = query.trim() !== "";
  let message: string | null = null;
  if (search.status === "loading") message = "Loading…";
  else if (search.status === "error")
    message = "Search isn't available right now.";
  else if (flat.length === 0) message = `No results for “${query.trim()}”`;

  const showDropdown = isOpen && hasQuery;

  function select(result: SearchResult) {
    setQuery(result.name);
    setIsOpen(false);
    setActiveIndex(-1);
    onSelect(result);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); // stop the browser from reloading the page
    // Enter picks the highlighted row, or the first one if none is highlighted
    const result = flat[activeIndex] ?? flat[0];
    if (result) select(result);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault(); // otherwise the cursor jumps to the start/end of the text
      if (!isOpen) {
        setIsOpen(true);
        return;
      }
      if (flat.length === 0) return;
      const step = event.key === "ArrowDown" ? 1 : -1;
      // Wrap around: down from the last row goes to the first, and back
      setActiveIndex((i) => (i + step + flat.length) % flat.length);
    } else if (event.key === "Escape") {
      event.preventDefault(); // type="search" would clear the text on Esc
      setIsOpen(false);
      setActiveIndex(-1);
    }
  }

  function clear() {
    setQuery("");
    setActiveIndex(-1);
    inputRef.current?.focus();
  }

  return (
    <div className="search-box">
      <form className="search-bar" role="search" onSubmit={handleSubmit}>
        <input
          ref={inputRef}
          className="search-bar__input"
          type="search"
          placeholder="Search a suburb or school"
          aria-label="Search a suburb or school"
          // Combobox pattern (WAI-ARIA): tells screen readers this input has a list
          role="combobox"
          aria-autocomplete="list"
          aria-expanded={showDropdown}
          aria-controls={LISTBOX_ID}
          aria-activedescendant={
            showDropdown && activeIndex >= 0 ? optionId(activeIndex) : undefined
          }
          autoComplete="off" // hide the browser's own suggestions
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            setIsOpen(true);
            setActiveIndex(-1);
          }}
          onFocus={() => setIsOpen(true)}
          onBlur={() => setIsOpen(false)}
          onKeyDown={handleKeyDown}
        />

        {query && (
          <button
            className="search-bar__button"
            type="button"
            aria-label="Clear search"
            onClick={clear}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M19 6.41 17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z" />
            </svg>
          </button>
        )}

        <button
          className="search-bar__button"
          type="submit"
          aria-label="Search"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M15.5 14h-.79l-.28-.27A6.47 6.47 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z" />
          </svg>
        </button>
      </form>

      {showDropdown && (
        <SearchDropdown
          groups={groups}
          query={query}
          activeIndex={activeIndex}
          message={message}
          onSelect={select}
          onHover={setActiveIndex}
        />
      )}
    </div>
  );
}
