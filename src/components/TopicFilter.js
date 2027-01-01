import React from "react";

// Topic buttons for a list whose items have `topics`. Clicking the selected
// topic again clears it.
function TopicFilter({ items, selected, onSelect }) {
  const topics = [...new Set(items.flatMap((item) => item.topics))];
  return (
    <>
      <h2 className="filter-title">Filter by topic</h2>
      <div className="chips">
        {topics.map((topic) => (
          <button
            key={topic}
            type="button"
            className="chip"
            aria-pressed={topic === selected}
            onClick={() => onSelect(topic === selected ? null : topic)}
          >
            {topic}
          </button>
        ))}
      </div>
    </>
  );
}

export default TopicFilter;
