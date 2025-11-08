import React from "react";
import "./experience.css";

const jobs = [
  {
    title: "Frontend Developer",
    company: "changezi technologies",
    period: "2024 — Present",
    bullets: [
      "Built reusable React components and a small design system.",
      "Improved performance and accessibility of the main product.",
    ],
  },
  {
    title: "Junior Web Developer",
    company: "iconpro solutions Ltd.",
    period: "2021 — 2023",
    bullets: [
      "Implemented responsive UI and client-side features.",
      "Collaborated with designers and backend engineers to ship features.",
    ],
  },
];

export default function Experience() {
  return (
    <section className="experience" aria-labelledby="experience-heading">
      <div className="experience-inner">
        <h2 id="experience-heading">Experience</h2>

        <div className="job-list" role="list">
          {jobs.map((job, i) => (
            <article className="job-card" key={i} role="listitem">
              <div className="job-head">
                <h3 className="job-title">{job.title}</h3>
                <span className="period">{job.period}</span>
              </div>

              <div className="company">{job.company}</div>

              <ul className="job-bullets">
                {job.bullets.map((b, j) => (
                  <li key={j}>{b}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}