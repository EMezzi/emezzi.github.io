import React, { useState } from "react";
import { FiSearch } from "react-icons/fi";
import { Band } from "../Section";
import TopicFilter from "../TopicFilter";
import PublicationCard from "./PublicationCard";
import publications from "./publications";

function matches(pub, search) {
  const text = [pub.title, pub.venue, pub.summary, ...pub.authors, ...pub.topics]
    .join(" ")
    .toLowerCase()
    // So that the full name finds these papers too
    .replace("llms", "llms large language models");
  return search
    .toLowerCase()
    .split(/\s+/)
    .every((word) => text.includes(word));
}

function PublicationsPage() {
  const [search, setSearch] = useState("");
  const [topic, setTopic] = useState(null);

  const found = publications.filter(
    (pub) => (!topic || pub.topics.includes(topic)) && matches(pub, search)
  );
  const years = [...new Set(found.map((pub) => pub.year))].sort(
    (a, b) => b - a
  );

  return (
    <Band>
      <div className="header">
        <h1 className="display">My publications</h1>
        <div className="search-box">
          <FiSearch aria-hidden="true" />
          <input
            type="search"
            placeholder="Search publications"
            aria-label="Search publications"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </div>
        <TopicFilter
          items={publications}
          selected={topic}
          onSelect={setTopic}
        />
        <p className="quiet small" aria-live="polite">
          {found.length === 0
            ? "No publications match. Try another word or topic."
            : `${found.length} of ${publications.length} publications`}
        </p>
      </div>

      {years.map((year) => (
        <section key={year}>
          <h2 className="headline publication-year">{year}</h2>
          {found
            .filter((pub) => pub.year === year)
            .map((pub) => (
              <PublicationCard key={pub.id} publication={pub} />
            ))}
        </section>
      ))}

      <p className="page-note">
        Citations and updates are on my{" "}
        <a
          href="https://scholar.google.com/citations?user=4aYC468AAAAJ&hl=en"
          target="_blank"
          rel="noopener noreferrer"
        >
          Google Scholar profile
        </a>
        .
      </p>
    </Band>
  );
}

export default PublicationsPage;
