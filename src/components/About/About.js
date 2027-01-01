import React from "react";
import { Band, MoreLink, RecentPublications, SectionHeading } from "../Section";
import AboutGraph from "./AboutGraph";
import Story from "./Story";
import TalkCard from "../Talks/TalkCard";
import talks from "../Talks/talksData";

const recognitions = [
  {
    date: "December 2025",
    title: "Student Merit - Travel Award",
    text: "From the Society for Risk Analysis, for research on risk analysis in cybersecurity.",
  },
  {
    date: "August 2024",
    title: "International Cyber Security Summer School",
    text: "Selected among 60 international participants for a program organized with NATO NCI Agency, Europol and Leiden University.",
  },
];

function About() {
  return (
    <>
      <Band>
        <div className="header">
          <h1 className="display">Get to know me</h1>
          <p className="subhead">
            Hi everyone! I am Emanuele from Italy, a PhD researcher at
            Vrije Universiteit Amsterdam.
          </p>
          <p>
            Explore the graph to find my interests, the languages I speak, my
            research areas and the tools I use.
          </p>
        </div>
        <AboutGraph />
      </Band>

      <Story />

      <Band>
        <SectionHeading
          title="Talks and lectures"
          subtitle="Here are the recent ones."
          action={<MoreLink to="/talks">See all talks</MoreLink>}
        />
        <div className="grid two">
          {talks.slice(0, 2).map((talk) => (
            <TalkCard key={talk.title} talk={talk} />
          ))}
        </div>
      </Band>

      <Band gray>
        <SectionHeading
          title="Awards and programs"
          subtitle="Recognition I've received along the way."
          action={<MoreLink to="/resume">See my full CV</MoreLink>}
        />
        <div className="grid two">
          {recognitions.map((item) => (
            <article key={item.title} className="tile award">
              <h3 className="title">{item.title}</h3>
              <p className="quiet small">{item.date}</p>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </Band>

      <RecentPublications />
    </>
  );
}

export default About;
