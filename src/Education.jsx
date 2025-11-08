import React from "react";
import "./education.css";

const schools = [
  {
    degree: "BsSc. in Computer Science",
    school: "university of management and technology",
    period: "2022 — 2026 (expected)",
    notes: "Relevant coursework: Web Development, Data Structures, Databases., active in web dev club.",
  },
  {
    degree: "ICS",
    school: "Tameer-i-Nau Public College Quetta",
    period: "2019 — 2021",
    notes: "Science stream — strong foundation in mathematics and computing.",
  },
];

export default function Education() {
  return (
    <section className="education" aria-labelledby="education-heading">
      <div className="education-inner">
        <h2 id="education-heading">Education</h2>

        <div className="edu-list" role="list">
          {schools.map((s, i) => (
            <article
              className="edu-card"
              key={i}
              role="listitem"
              style={{ animationDelay: `${i * 90}ms` }}
            >
              <div className="edu-head">
                <div className="edu-icon" aria-hidden>
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
                    <path d="M12 2L2 7l10 5 10-5-10-5z" fill="url(#g)"/>
                    <path d="M2 17l10 5 10-5" stroke="rgba(0,0,0,0.06)" strokeWidth="1.2"/>
                    <defs>
                      <linearGradient id="g" x1="0" x2="1">
                        <stop offset="0" stopColor="#7ad7ff"/>
                        <stop offset="1" stopColor="#2b83c7"/>
                      </linearGradient>
                    </defs>
                  </svg>
                </div>

                <div className="edu-meta">
                  <h3 className="edu-degree">{s.degree}</h3>
                  <div className="edu-school">{s.school}</div>
                </div>

                <div className="edu-period">{s.period}</div>
              </div>

              <p className="edu-notes">{s.notes}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}