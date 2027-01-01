import React, { useState } from "react";
import { FaFileAlt, FaQuoteRight } from "react-icons/fa";
import { FiChevronDown } from "react-icons/fi";
import { SiArxiv } from "react-icons/si";
import { getPaperUrl } from "./publications";

const ME = "Emanuele Mezzi";

function toBibtex(pub) {
  const fields = {
    title: `{${pub.title}}`,
    author: pub.authors.join(" and "),
    journal: pub.journal,
    booktitle: pub.booktitle,
    volume: pub.volume,
    number: pub.number,
    pages: pub.pages,
    year: pub.year,
    doi: pub.doi,
    eprint: pub.arxiv,
    archivePrefix: pub.arxiv && "arXiv",
  };
  const lines = Object.entries(fields)
    .filter(([, value]) => value)
    .map(([key, value]) => `  ${key} = {${value}}`);
  return `@${pub.type}{${pub.id},\n${lines.join(",\n")}\n}`;
}

function PublicationCard({ publication: pub }) {
  const [copyLabel, setCopyLabel] = useState("Copy BibTeX");
  const arxivUrl = pub.arxiv && `https://arxiv.org/abs/${pub.arxiv}`;
  const paperUrl = getPaperUrl(pub);

  async function copyBibtex() {
    try {
      await navigator.clipboard.writeText(toBibtex(pub));
      setCopyLabel("Copied!");
    } catch {
      setCopyLabel("Copy failed");
    }
    setTimeout(() => setCopyLabel("Copy BibTeX"), 2000);
  }

  return (
    <article className="tile publication-card">
      {pub.image && (
        <figure className="publication-figure">
          <a
            href={pub.image}
            target="_blank"
            rel="noopener noreferrer"
            title="Open full size"
          >
            <img src={pub.image} alt={pub.imageAlt} />
          </a>
          <figcaption className="quiet small">{pub.imageCredit}</figcaption>
        </figure>
      )}
      <div className="publication-content">
        <p className="quiet small">{pub.venue}</p>
        <h3 className="title">
          <a href={paperUrl} target="_blank" rel="noopener noreferrer">
            {pub.title}
          </a>
        </h3>
        <p className="small">
          {pub.authors.map((author, i) => (
            <React.Fragment key={author}>
              {i > 0 && ", "}
              {author === ME ? <strong>{author}</strong> : author}
            </React.Fragment>
          ))}
        </p>
        <p>{pub.summary}</p>

        {pub.abstract && (
          <details className="publication-abstract">
            <summary>
              Abstract <FiChevronDown aria-hidden="true" />
            </summary>
            <p>{pub.abstract}</p>
          </details>
        )}

        <div className="publication-links">
          {pub.doi && (
            <a
              href={paperUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="button compact"
            >
              <FaFileAlt /> Paper
            </a>
          )}
          {arxivUrl && (
            <a
              href={arxivUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="button compact"
            >
              <SiArxiv /> arXiv
            </a>
          )}
          <button
            type="button"
            className="button compact plain"
            onClick={copyBibtex}
          >
            <FaQuoteRight /> <span aria-live="polite">{copyLabel}</span>
          </button>
        </div>
      </div>
    </article>
  );
}

export default PublicationCard;
