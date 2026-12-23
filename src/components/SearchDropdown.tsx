import { useEffect } from "react";
import { LISTBOX_ID, optionId } from "../constants/searchIds";
import { splitMatch } from "../utils/splitMatch";
import type { DropdownGroup, SearchResult } from "../types/search";
import "./SearchDropdown.css";

type SearchDropdownProps = {
  groups: DropdownGroup[];
  query: string;
  /** Index into the flat list of all items (across groups); -1 = none */
  activeIndex: number;
  /** Shown instead of results: "Loading…", "No results…" */
  message: string | null;
  onSelect: (result: SearchResult) => void;
  onHover: (index: number) => void;
};

export default function SearchDropdown({
  groups,
  query,
  activeIndex,
  message,
  onSelect,
  onHover,
}: SearchDropdownProps) {
  // Keep the highlighted option visible when ↑/↓ moves it out of the scroll area
  useEffect(() => {
    if (activeIndex >= 0) {
      document
        .getElementById(optionId(activeIndex))
        ?.scrollIntoView({ block: "nearest" });
    }
  }, [activeIndex]);

  // Where each group starts in the flat list (across all groups), so every row
  // knows its number and can be compared with activeIndex.
  // e.g. groups with 3 and 5 items -> starts [0, 3]
  const groupStarts = groups.map((_, g) =>
    groups.slice(0, g).reduce((sum, group) => sum + group.items.length, 0),
  );

  return (
    <div
      className="search-dropdown"
      // Clicking inside the list must not take focus away from the input:
      // otherwise the input's onBlur closes the list before the click arrives.
      onMouseDown={(event) => event.preventDefault()}
    >
      {message ? (
        <p className="search-dropdown__message" role="status">
          {message}
        </p>
      ) : (
        <div id={LISTBOX_ID} role="listbox" aria-label="Search results">
          {groups.map((group, g) => (
            <div
              key={group.key}
              role="group"
              aria-labelledby={`search-group-${group.key}`}
            >
              <div
                id={`search-group-${group.key}`}
                className="search-dropdown__heading"
              >
                {group.label}
              </div>

              {group.items.map((item, i) => {
                const index = groupStarts[g] + i;
                const active = index === activeIndex;
                const [before, match, after] = splitMatch(item.name, query);
                return (
                  <div
                    // ids are only unique within a type (city 5 ≠ suburb 5)
                    key={`${item.type}-${item.id}`}
                    id={optionId(index)}
                    role="option"
                    aria-selected={active}
                    className={`search-dropdown__option${active ? " is-active" : ""}`}
                    onMouseEnter={() => onHover(index)}
                    onClick={() => onSelect(item)}
                  >
                    <span className="search-dropdown__name">
                      {before}
                      <strong>{match}</strong>
                      {after}
                    </span>
                    {item.subtitle && (
                      <span className="search-dropdown__subtitle">
                        {item.subtitle}
                      </span>
                    )}
                    {item.tags.length > 0 && (
                      <span className="search-dropdown__tags">
                        {item.tags.map((tag) => (
                          <span
                            key={tag.kind}
                            className="search-dropdown__tag"
                            // The CSS picks a colour from these two attributes
                            data-kind={tag.kind}
                            data-value={tag.value}
                          >
                            {tag.label}
                          </span>
                        ))}
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
