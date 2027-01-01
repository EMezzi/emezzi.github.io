import React from "react";
import { Link } from "react-router-dom";
import { socials } from "./Section";

function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-columns">
        <div>
          <h2>Emanuele Mezzi</h2>
          <p>AI researcher working on reliable AI for threat intelligence.</p>
        </div>
        <div>
          <h3>Contact</h3>
          <ul className="footer-socials">
            {socials.map(({ label, icon: Icon, url }) => (
              <li key={label}>
                <a href={url} target="_blank" rel="noopener noreferrer">
                  <Icon aria-hidden="true" /> {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3>Sitemap</h3>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About</Link></li>
            <li><Link to="/project">Publications</Link></li>
            <li><Link to="/talks">Talks</Link></li>
            <li><Link to="/resume">Resume</Link></li>
          </ul>
        </div>
      </div>
      <div className="wrap">
        <p className="footer-copyright">
          Designed and Developed by Emanuele Mezzi. Copyright ©{" "}
          {new Date().getFullYear()} EM
        </p>
      </div>
    </footer>
  );
}

export default Footer;
