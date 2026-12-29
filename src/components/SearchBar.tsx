import {
  useMemo,
  useRef,
  useState,
  type FormEvent,
  type KeyboardEvent,
} from "react";
import { useSearchIndex } from "../hooks/useSearchIndex";
import { useSearchHistory } from "../hooks/useSearchHistory";
import { useAuth } from "../auth/AuthContext";
import { GROUP_LIMITS } from "../constants/search";
import { filterSearchIndex } from "../utils/filterSearchIndex";
import { toDropdownGroups } from "../utils/toDropdownGroups";
import type { DropdownGroup, SearchResult } from "../types/search";
import { LISTBOX_ID, optionId } from "../constants/searchIds";
import SearchDropdown from "./SearchDropdown";
import Icon from "../icons/Icon";
import "./SearchBar.css";

type SearchBarProps = {
  onSelect: (result: SearchResult) => void;
};

export default function SearchBar({ onSelect }: SearchBarProps) {
  const search = useSearchIndex();
  const { user } = useAuth();
  const history = useSearchHistory(user?.id ?? null);
  const inputRef = useRef<HTMLInputElement>(null);

  // The only state: what is typed, whether the list is open, which row is highlighted
  const [query, setQuery] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);

  const hasQuery = query.trim() !== "";

  // Signed in, nothing typed: the recent searches, found in the index by type
  // and id (so a row opens exactly like a fresh search). One the index no longer
  // has is left out.
  const recentGroups = useMemo<DropdownGroup[]>(() => {
    if (search.status !== "ready" || history.entries.length === 0) return [];
    const byKey = new Map<string, SearchResult>();
    for (const group of search.index.groups) {
      for (const item of group.items) {
        byKey.set(`${group.type}-${item.id}`, { ...item, type: group.type });
      }
    }
    const items = history.entries.flatMap((entry) => {
      const item = byKey.get(`${entry.type}-${entry.id}`);
      return item ? [item] : [];
    });
    return items.length > 0
      ? [{ key: "recent", label: "Recent searches", items, recent: true }]
      : [];
  }, [search, history.entries]);

  // Results are *calculated* from the index and the query, not stored in state:
  // storing them too would give two copies that can disagree.
  const groups = useMemo(() => {
    if (!hasQuery) return recentGroups;
    return search.status === "ready"
      ? toDropdownGroups(filterSearchIndex(search.index, query, GROUP_LIMITS))
      : [];
  }, [search, query, hasQuery, recentGroups]);

  // One flat list across all groups, so ↑/↓ can move from "Places" to "Schools"
  const flat = useMemo<SearchResult[]>(
    () => groups.flatMap((g) => g.items),
    [groups],
  );

  let message: string | null = null;
  if (search.status === "loading") message = "Loading…";
  else if (search.status === "error")
    message = "Search isn't available right now.";
  else if (flat.length === 0) message = `No results for “${query.trim()}”`;

  // Typed something: results (or a message). Empty: the recent searches, if any.
  const showDropdown = isOpen && (hasQuery || recentGroups.length > 0);

  function select(result: SearchResult) {
    setQuery(result.name);
    setIsOpen(false);
    setActiveIndex(-1);
    history.add(result.type, result.id, result.name); // does nothing when signed out
    onSelect(result);
  }

  function removeRecent(result: SearchResult) {
    history.remove(result.type, result.id);
    setActiveIndex(-1);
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
    } else if (event.key === "Delete" && !hasQuery && flat[activeIndex]) {
      // Keyboard users remove the highlighted recent search (like Chrome)
      event.preventDefault();
      removeRecent(flat[activeIndex]);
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
            <Icon name="close" size={22} />
          </button>
        )}

        <button
          className="search-bar__button"
          type="submit"
          aria-label="Search"
        >
          <Icon name="search" size={22} />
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
          onRemove={removeRecent}
          onClearRecent={() => {
            history.clear();
            setActiveIndex(-1);
          }}
        />
      )}
    </div>
  );
}
