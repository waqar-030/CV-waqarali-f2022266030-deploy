import React from "react";
import "./about.css";

const skills = [
  { name: "React", pct: 90 },
  { name: "JavaScript (ES6+)", pct: 85 },
  { name: "HTML & CSS", pct: 92 },
  { name: "Accessibility", pct: 78 },
];

export default function About() {
  return (
    <section className="about" aria-labelledby="about-heading">
      <div className="about-card">
        <div className="about-left">
          <h2 id="about-heading">About</h2>
          <p className="lead">
            Motivated web developer crafting modern, accessible and responsive
            web experiences using React, modern JavaScript and thoughtful UI
            design. I focus on performance, maintainability and polished UX.
          </p>

          <div className="badges" aria-hidden="true">
            <span className="badge">Frontend</span>
            <span className="badge">UI Design</span>
            <span className="badge">Performance</span>
            <span className="badge">Accessibility</span>
          </div>

          <a className="cta-link" href="#contact">Let's work together →</a>
        </div>

        <div className="about-right" aria-hidden="false">
          <ul className="highlights">
            <li>3+ years building responsive web interfaces</li>
            <li>Component-driven development & design systems</li>
            <li>Testing, CI and collaborative workflows with Git</li>
          </ul>

          <div className="skill-list" aria-label="Skill proficiency">
            {skills.map((s) => (
              <div className="skill" key={s.name}>
                <div className="skill-row">
                  <span className="skill-name">{s.name}</span>
                  <span className="skill-pct">{s.pct}%</span>
                </div>
                <div className="bar" role="progressbar" aria-valuenow={s.pct} aria-valuemin="0" aria-valuemax="100">
                  <div className="fill" style={{ width: `${s.pct}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}