import React from "react";
import { FiChevronRight } from "react-icons/fi";

function TalkCard({ talk }) {
  return (
    <article className="tile talk-card">
      <ul className="tags">
        {talk.topics.map((topic) => (
          <li key={topic}>{topic}</li>
        ))}
      </ul>
      <p className="quiet small">{talk.date}</p>
      <h3 className="title">{talk.title}</h3>
      {talk.subtitle && <p className="quiet">{talk.subtitle}</p>}
      <p>{talk.text}</p>
      <p className="small">
        <strong>{talk.event}</strong>
        <br />
        {talk.host}
      </p>
      {talk.links && (
        <p className="talk-links">
          {talk.links.map((link) => (
            <a
              key={link.url}
              className="more-link"
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              {link.label}
              <FiChevronRight aria-hidden="true" />
            </a>
          ))}
        </p>
      )}
    </article>
  );
}

export default TalkCard;
