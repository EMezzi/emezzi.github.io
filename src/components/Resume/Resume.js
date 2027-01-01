import React from "react";
import { FiDownload } from "react-icons/fi";
import pdf from "../../Assets/EM_CV.pdf";
import publications, { getPaperUrl } from "../Publications/publications";
import { Band, MoreLink, SectionHeading } from "../Section";
import {
  awards,
  education,
  experience,
  interests,
  lectures,
  papers,
  skills,
  summary,
} from "./resumeData";

// A job or a degree: what, where and when on the left, the details on the right.
function Position({ title, place, dates, note, points }) {
  return (
    <article className="tile position">
      <div>
        <p className="quiet small">{dates}</p>
        <h3 className="title">{title}</h3>
        <p>{place}</p>
        {note && <p className="quiet small">{note}</p>}
      </div>
      <ul>
        {points.map((point) => (
          <li key={point.label}>
            <strong>{point.label}:</strong> {point.text}
          </li>
        ))}
      </ul>
    </article>
  );
}

function Paper({ id, venue, text }) {
  const pub = publications.find((item) => item.id === id);
  return (
    <article className="tile cv-card">
      <p className="quiet small">{venue}</p>
      <h3 className="title">
        <a href={getPaperUrl(pub)} target="_blank" rel="noopener noreferrer">
          {pub.title}
        </a>
      </h3>
      <p className="small">{pub.authors.join(", ")}</p>
      <p>{text}</p>
    </article>
  );
}

// A lecture or an award
function Event({ date, title, place, text }) {
  return (
    <article className="tile cv-card">
      <p className="quiet small">{date}</p>
      <h3 className="title">{title}</h3>
      <p className="small">{place}</p>
      <p>{text}</p>
    </article>
  );
}

// The skills or the interests
function Topics({ items }) {
  return (
    <div className="grid three">
      {items.map((item) => (
        <article key={item.title} className="tile cv-card">
          <h3 className="title">{item.title}</h3>
          <p>{item.text}</p>
        </article>
      ))}
    </div>
  );
}

function Resume() {
  return (
    <>
      <Band>
        <div className="header cv-header">
          <h1 className="display">My CV</h1>
          <p className="subhead">{summary.title}</p>
          <p>{summary.text}</p>
          <a
            href={pdf}
            target="_blank"
            rel="noopener noreferrer"
            className="button"
          >
            <FiDownload aria-hidden="true" /> Download CV
          </a>
        </div>
      </Band>

      <Band gray>
        <SectionHeading title="Work experience" />
        <div className="grid">
          {experience.map((item) => (
            <Position key={item.title} {...item} />
          ))}
        </div>
      </Band>

      <Band>
        <SectionHeading title="Education" />
        <div className="grid">
          {education.map((item) => (
            <Position key={item.title} {...item} />
          ))}
        </div>
      </Band>

      <Band gray>
        <SectionHeading
          title="Selected papers"
          action={<MoreLink to="/project">See all publications</MoreLink>}
        />
        <div className="grid two cv-papers">
          {papers.map((item) => (
            <Paper key={item.id} {...item} />
          ))}
        </div>
      </Band>

      <Band>
        <SectionHeading title="Technical skills" />
        <Topics items={skills} />
      </Band>

      <Band gray>
        <SectionHeading
          title="Talks and lectures"
          action={<MoreLink to="/talks">See all talks</MoreLink>}
        />
        <div className="grid two">
          {lectures.map((item) => (
            <Event key={item.title} {...item} />
          ))}
        </div>
      </Band>

      <Band>
        <SectionHeading title="Awards" />
        <div className="grid two">
          {awards.map((item) => (
            <Event key={item.title} {...item} />
          ))}
        </div>
      </Band>

      <Band gray>
        <SectionHeading title="Interests" />
        <Topics items={interests} />
      </Band>
    </>
  );
}

export default Resume;
