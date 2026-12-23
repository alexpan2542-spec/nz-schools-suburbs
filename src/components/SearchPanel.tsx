import type { TopicId } from "../types/topics";
import type { SearchResult } from "../types/search";
import SearchBar from "./SearchBar";
import TopicPicker from "./TopicPicker";
import "./SearchPanel.css";

type SearchPanelProps = {
  topics: TopicId[];
  onTopicsChange: (topics: TopicId[]) => void;
  onSelect: (result: SearchResult) => void;
};

/** The search card at the top of the left column: header, topic chips and the search bar. */
export default function SearchPanel({
  topics,
  onTopicsChange,
  onSelect,
}: SearchPanelProps) {
  return (
    <section className="search-panel" aria-labelledby="search-panel-title">
      <h1 id="search-panel-title" className="search-panel__title">
        I am new here, I want to know…
      </h1>
      <TopicPicker selected={topics} onChange={onTopicsChange} />
      <SearchBar onSelect={onSelect} />
    </section>
  );
}
