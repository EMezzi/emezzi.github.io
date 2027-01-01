import React from "react";
import publications, { getPaperUrl } from "../Publications/publications";
import { Band, MoreLink, SectionHeading } from "../Section";
import talks from "../Talks/talksData";

const edma = publications.find((pub) => pub.id === "mezzi2026edma");

// `event` is the name of the event in Talks/talksData.js, which has the date
// and the link.
const presentations = [
  {
    event: "Cybersecurity + Academia Day",
    title: "Women4Cyber",
    text: "Gave a lecture at Cybersecurity + Academia Day on how reliable LLMs are in cyber threat intelligence.",
  },
  {
    event: "ICT.OPEN 2026",
    title: "ICT.OPEN",
    text: "Presented RUNE in the Application-Oriented AI track: how explicit reasoning helps retrieve satellite and aerial images from complex text queries.",
  },
  {
    event: "Amsterdam 2025 FIRST Technical Colloquium",
    title: "FIRST",
    text: "Presented at the Technical Colloquium in Amsterdam: how LLMs perform on 350 threat intelligence reports.",
  },
].map((item) => ({
  ...item,
  talk: talks.find((talk) => talk.event === item.event),
}));

function Highlights() {
  return (
    <Band>
      <SectionHeading
        title="Highlights"
        subtitle="My work at a glance."
        action={<MoreLink to="/about">Learn more about me</MoreLink>}
      />
      <div className="grid three">
        <a
          className="tile highlight main"
          href={getPaperUrl(edma)}
          target="_blank"
          rel="noopener noreferrer"
        >
          <div>
            <p className="small">Main track</p>
            <h3 className="display">NeurIPS 2026</h3>
            <p>
              EDMA: multimodal question answering, one measurable step at a
              time.
            </p>
          </div>
          <img src={edma.image} alt={edma.imageAlt} />
        </a>
        {presentations.map(({ title, text, talk }) => (
          <a
            key={title}
            className="tile highlight"
            href={talk.links[0].url}
            target="_blank"
            rel="noopener noreferrer"
          >
            <p className="quiet small">{talk.date}</p>
            <h3 className="headline">{title}</h3>
            <p>{text}</p>
          </a>
        ))}
      </div>
    </Band>
  );
}

export default Highlights;
