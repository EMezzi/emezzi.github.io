import React, { useState } from "react";
import categories from "../About/graphData";
import { getPapersByTopic } from "../Publications/publications";
import { Band, PaperList } from "../Section";

const areas = categories.find((c) => c.id === "research").items;

// Who I am, the question behind my research, and the areas that it covers.
function Intro() {
  const [selected, setSelected] = useState(areas[0]);
  const Icon = selected.icon;

  return (
    <Band gray className="intro">
      <div className="intro-text">
        <h2 className="headline">
          Hi, I am Emanuele.{" "}
          <span className="quiet">
            I am a PhD researcher at Vrije Universiteit Amsterdam, working at
            the intersection of neuro-symbolic AI, uncertainty quantification,
            and threat intelligence, guided by one question:
          </span>
        </h2>
        <p className="headline">Can we rely on what AI tells us?</p>
      </div>
      <div>
        <div className="chips" role="group" aria-label="Research areas">
          {areas.map((area) => (
            <button
              key={area.label}
              type="button"
              className="chip"
              aria-pressed={area === selected}
              onClick={() => setSelected(area)}
            >
              {area.label}
            </button>
          ))}
        </div>
        <div className="tile research-details" aria-live="polite">
          <div>
            <h3 className="headline">
              <Icon aria-hidden="true" />
              {selected.label}
            </h3>
            <p>{selected.text}</p>
          </div>
          <PaperList papers={getPapersByTopic(selected.label)} />
        </div>
      </div>
    </Band>
  );
}

export default Intro;
