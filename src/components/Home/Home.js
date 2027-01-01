import React from "react";
import { Link } from "react-router-dom";
import { Band, RecentPublications } from "../Section";
import HeroIllustration from "./HeroIllustration";
import Highlights from "./Highlights";
import Intro from "./Intro";

function Home() {
  return (
    <>
      <Band still className="hero">
        <div className="header">
          <h1 className="display">Building AI systems that people can trust</h1>
          <p className="subhead">
            <span>Neuro-symbolic AI.</span>{" "}
            <span>Uncertainty Quantification.</span>{" "}
            <span>Threat Intelligence.</span>
          </p>
          <Link to="/project" className="button">
            Read my publications
          </Link>
        </div>
        <HeroIllustration />
      </Band>

      <Intro />
      <Highlights />
      <RecentPublications gray />
    </>
  );
}

export default Home;
