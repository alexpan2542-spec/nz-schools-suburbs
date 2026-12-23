import { useState } from "react";
import { TOPICS } from "../constants/topics";
import type { TopicId } from "../types/topics";
import "./TopicPicker.css";

type TopicPickerProps = {
  selected: TopicId[];
  onChange: (selected: TopicId[]) => void;
};

/**
 * A row of checkboxes that look like chips. They are real <input type="checkbox">
 * elements (hidden visually, not removed), so keyboard and screen readers work.
 */
export default function TopicPicker({ selected, onChange }: TopicPickerProps) {
  const [showMore, setShowMore] = useState(false);

  const visible = TOPICS.filter((topic) => showMore || !topic.more);
  const hiddenCount = TOPICS.filter((topic) => topic.more).length;

  function toggle(id: TopicId) {
    onChange(
      selected.includes(id)
        ? selected.filter((t) => t !== id)
        : [...selected, id],
    );
  }

  return (
    <fieldset className="topic-picker">
      <legend className="visually-hidden">Topics to show on the map</legend>

      {visible.map((topic) => {
        const checked = selected.includes(topic.id);
        return (
          <label
            key={topic.id}
            className={`chip${checked ? " chip--checked" : ""}`}
          >
            <input
              type="checkbox"
              className="visually-hidden"
              checked={checked}
              onChange={() => toggle(topic.id)}
            />
            {checked && (
              <svg
                className="chip__tick"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path d="M9 16.17 4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
              </svg>
            )}
            {topic.label}
          </label>
        );
      })}

      <button
        type="button"
        className="chip chip--more"
        aria-expanded={showMore}
        onClick={() => setShowMore((s) => !s)}
      >
        {showMore ? "Less" : `More (${hiddenCount})`}
      </button>
    </fieldset>
  );
}
