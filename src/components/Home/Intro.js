import React, { useLayoutEffect, useRef, useState } from "react";
import categories from "../About/graphData";
import { Band } from "../Section";

const research = categories.find((c) => c.id === "research").items;

// What the three main areas are, and what I do in them. The icons come from
// About/graphData.js, by `label`.
const areas = [
  {
    label: "Threat Intelligence",
    text: "Collecting and analyzing information about threats, so that organizations can prepare and respond. I benchmark how LLMs fail in cyber threat intelligence, and retrieve satellite and aerial images from complex text queries.",
  },
  {
    label: "Neuro-symbolic AI",
    text: "Neural networks learn from data, while symbolic reasoning follows explicit rules and logic. I combine the two, pairing foundation models with symbolic logic and mathematical methods, so that complex multimodal retrieval and reasoning are traceable and explainable.",
  },
  {
    label: "Uncertainty Quantification",
    text: "AI models and systems make errors, and uncertainty quantification measures how likely they are and where they come from. I formalize how errors and uncertainty propagate across multi-step AI pipelines, and use uncertainty to guide the reasoning of LLMs.",
  },
].map((area) => ({
  ...area,
  icon: research.find((item) => item.label === area.label).icon,
}));

// Who I am, the question behind my research, and the areas that it covers.
function Intro() {
  const [selected, setSelected] = useState(areas[0]);
  const details = useRef(null);
  const previousHeight = useRef(null);
  const Icon = selected.icon;

  const select = (area) => {
    previousHeight.current = details.current.getBoundingClientRect().height;
    setSelected(area);
  };

  // The box fits its content, so its height glides to that of the new area.
  useLayoutEffect(() => {
    const box = details.current;
    const from = previousHeight.current;
    if (
      from === null ||
      !box.animate ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return undefined;
    }
    const to = box.getBoundingClientRect().height;
    const animation = box.animate(
      [
        { height: `${from}px`, overflow: "hidden" },
        { height: `${to}px`, overflow: "hidden" },
      ],
      { duration: 400, easing: "cubic-bezier(0.25, 0.1, 0.25, 1)" }
    );
    return () => animation.cancel();
  }, [selected]);

  return (
    <Band gray className="intro">
      <div className="intro-text">
        <h2 className="headline">
          Hi, I am Emanuele.{" "}
          <span className="quiet">
            I am a PhD researcher at Vrije Universiteit Amsterdam, guided by
            one question:
          </span>
        </h2>
        <p className="headline">
          How can we build trustworthy AI systems for threat&nbsp;intelligence?
        </p>
      </div>
      <div>
        <div className="chips" role="group" aria-label="Research areas">
          {areas.map((area) => (
            <button
              key={area.label}
              type="button"
              className="chip"
              aria-pressed={area === selected}
              onClick={() => select(area)}
            >
              {area.label}
            </button>
          ))}
        </div>
        <div
          ref={details}
          className="tile research-details"
          aria-live="polite"
        >
          <h3 className="headline">
            <Icon aria-hidden="true" />
            {selected.label}
          </h3>
          <p>{selected.text}</p>
        </div>
      </div>
    </Band>
  );
}

export default Intro;
