import React from "react";
import { Band } from "../Section";

function Story() {
  return (
    <Band gray>
      <div className="story">
        <h2 className="title">How I got here</h2>
        <p className="headline">I started with computer science in Italy.</p>
        <p className="headline quiet">
          After my BSc at the University of Salerno, I moved to the Netherlands
          for an MSc in Data Science at the University of Amsterdam.
        </p>
        <div className="grid two">
          <p>
            For my thesis at the University of Salerno, I built recurrent neural
            networks that classify spoken language from lip movements. At the
            University of Amsterdam, I worked on value networks and police case
            files, deriving criminal networks from written documents.
          </p>
          <p>
            Since September 2023 I have been a PhD researcher at Vrije
            Universiteit Amsterdam and TNO, working on Neuro-symbolic AI,
            Uncertainty Quantification, and Threat Intelligence. From 2024 to
            2025 I was also AI lead researcher and co-founder of Ethikon AI,
            where I directed a team of eight AI researchers and legal
            specialists.
          </p>
        </div>
      </div>
    </Band>
  );
}

export default Story;
