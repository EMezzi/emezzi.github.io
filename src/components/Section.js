import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { AiFillGithub } from "react-icons/ai";
import { FaLinkedinIn } from "react-icons/fa";
import { FiChevronRight } from "react-icons/fi";
import { SiGooglescholar } from "react-icons/si";
import publications, { getPaperUrl } from "./Publications/publications";

export const socials = [
  {
    label: "LinkedIn",
    icon: FaLinkedinIn,
    url: "https://www.linkedin.com/in/emanuele-mezzi",
  },
  { label: "GitHub", icon: AiFillGithub, url: "https://github.com/EMezzi" },
  {
    label: "Google Scholar",
    icon: SiGooglescholar,
    url: "https://scholar.google.com/citations?user=4aYC468AAAAJ&hl=en",
  },
];

// A full-width strip of the page, white or `gray`, with centered content. Its
// content fades in the first time that it is scrolled into view, unless `still`.
export function Band({ gray, still, className = "", children, ...rest }) {
  const band = useRef(null);
  const [shown, setShown] = useState(Boolean(still));

  useEffect(() => {
    if (shown) return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && setShown(true),
      { rootMargin: "0px 0px -15% 0px" }
    );
    observer.observe(band.current);
    return () => observer.disconnect();
  }, [shown]);

  const classes = ["band", gray && "gray", !shown && "waiting", className];
  return (
    <section ref={band} className={classes.filter(Boolean).join(" ")} {...rest}>
      <div className="wrap">{children}</div>
    </section>
  );
}

export function MoreLink({ to, children }) {
  return (
    <Link to={to} className="more-link">
      {children}
      <FiChevronRight aria-hidden="true" />
    </Link>
  );
}

export function PaperList({ papers }) {
  return (
    <ul className="paper-list">
      {papers.map((pub) => (
        <li key={pub.id}>
          <a href={getPaperUrl(pub)} target="_blank" rel="noopener noreferrer">
            {pub.title} <span className="quiet">{pub.year}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}

// A heading in two tones: a statement, then a quieter line, with an optional
// link on the right.
export function SectionHeading({ title, subtitle, action }) {
  return (
    <div className="section-heading">
      <h2 className="headline">
        {title} {subtitle && <span className="quiet">{subtitle}</span>}
      </h2>
      {action}
    </div>
  );
}

export function RecentPublications({ gray }) {
  return (
    <Band gray={gray}>
      <SectionHeading
        title="Recent publications"
        subtitle="The latest from my research."
        action={<MoreLink to="/project">See all publications</MoreLink>}
      />
      <div className="grid three">
        {publications.slice(0, 3).map((pub) => (
          <a
            key={pub.id}
            className="tile paper-card"
            href={getPaperUrl(pub)}
            target="_blank"
            rel="noopener noreferrer"
          >
            <img src={pub.image} alt={pub.imageAlt} />
            <div>
              <p className="quiet small">
                {pub.year} — {pub.venueName}
              </p>
              <h3 className="title">{pub.title}</h3>
            </div>
          </a>
        ))}
      </div>
    </Band>
  );
}
