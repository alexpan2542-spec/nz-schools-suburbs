import { useEffect } from "react";
import { LISTBOX_ID, optionId } from "../constants/searchIds";
import { splitMatch } from "../utils/splitMatch";
import Icon from "../icons/Icon";
import type { IconName } from "../icons/iconShapes";
import type { DropdownGroup, SearchGroupType, SearchResult } from "../types/search";
import "./SearchDropdown.css";

// The icon in front of each suggestion: the same pictures as the map markers
const TYPE_ICONS: Record<SearchGroupType, IconName> = {
  city: "city",
  suburb: "rent",
  school: "school",
};

// The "city" group holds cities and districts (and the Chatham Islands).
// Cities are named "... City", except Auckland; the rest get the district icon.
function iconFor(item: SearchResult): IconName {
  if (item.type !== "city") return TYPE_ICONS[item.type];
  const isCity = item.name.endsWith(" City") || item.name === "Auckland";
  return isCity ? "city" : "district";
}

type SearchDropdownProps = {
  groups: DropdownGroup[];
  query: string;
  /** Index into the flat list of all items (across groups); -1 = none */
  activeIndex: number;
  /** Shown instead of results: "Loading…", "No results…" */
  message: string | null;
  onSelect: (result: SearchResult) => void;
  onHover: (index: number) => void;
  /** Recent searches only: remove one row / the whole group */
  onRemove: (result: SearchResult) => void;
  onClearRecent: () => void;
};

export default function SearchDropdown({
  groups,
  query,
  activeIndex,
  message,
  onSelect,
  onHover,
  onRemove,
  onClearRecent,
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
                {group.recent && (
                  <button
                    type="button"
                    className="search-dropdown__clear"
                    // Not in the Tab order: the list is used with ↑/↓ from the input
                    tabIndex={-1}
                    onClick={onClearRecent}
                  >
                    Clear
                  </button>
                )}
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
                    className={`search-dropdown__option${active ? " is-active" : ""}${group.recent ? " is-recent" : ""}`}
                    onMouseEnter={() => onHover(index)}
                    onClick={() => onSelect(item)}
                  >
                    <span
                      className={`search-dropdown__icon search-dropdown__icon--${group.recent ? "recent" : item.type}`}
                    >
                      <Icon name={group.recent ? "recent" : iconFor(item)} size={20} />
                    </span>
                    <span className="search-dropdown__text">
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
                    {group.recent && (
                      <button
                        type="button"
                        className="search-dropdown__remove"
                        // Mouse only; keyboard users press Delete on the row
                        tabIndex={-1}
                        aria-label={`Remove ${item.name} from recent searches`}
                        title="Remove"
                        onClick={(event) => {
                          event.stopPropagation(); // don't open the item
                          onRemove(item);
                        }}
                      >
                        <Icon name="close" size={16} />
                      </button>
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
                    </span>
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
