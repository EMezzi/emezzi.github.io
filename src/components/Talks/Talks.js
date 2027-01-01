import React, { useState } from "react";
import { Band, RecentPublications } from "../Section";
import TopicFilter from "../TopicFilter";
import TalkCard from "./TalkCard";
import talks from "./talksData";

function Talks() {
  const [topic, setTopic] = useState(null);
  const shown = talks.filter((talk) => !topic || talk.topics.includes(topic));

  return (
    <>
      <Band>
        <div className="header">
          <h1 className="display">Check out my talks</h1>
          <TopicFilter items={talks} selected={topic} onSelect={setTopic} />
          <p className="quiet small" aria-live="polite">
            {topic ? `Talks about ${topic}` : "All talks"} ({shown.length})
          </p>
        </div>
        <div className="grid two">
          {shown.map((talk) => (
            <TalkCard key={talk.title} talk={talk} />
          ))}
        </div>
      </Band>
      <RecentPublications gray />
    </>
  );
}

export default Talks;
