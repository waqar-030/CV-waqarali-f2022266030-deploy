import React from "react";
import "./skills.css";

const skills = [
  { name: "React", level: 90, icon: "⚛️" },
  { name: "JavaScript", level: 85, icon: "🟨" },
  { name: "HTML/CSS", level: 92, icon: "🧩" },
  { name: "Git", level: 75, icon: "🔧" },
  { name: "Accessibility", level: 78, icon: "♿" },
  { name: "Testing", level: 70, icon: "🧪" },
];

export default function Skills() {
  return (
    <section className="skills" aria-labelledby="skills-heading">
      <div className="skills-inner">
        <h2 id="skills-heading">Skills</h2>

        <div className="skills-grid" role="list">
          {skills.map((s, i) => (
            <article
              className="skill-card"
              key={s.name}
              role="listitem"
              aria-label={`${s.name} proficiency ${s.level} percent`}
              style={{ animationDelay: `${i * 60}ms` }}
            >
              <div className="skill-top">
                <div className="skill-meta">
                  <span className="skill-icon" aria-hidden="true">{s.icon}</span>
                  <span className="skill-name">{s.name}</span>
                </div>
                <div className="skill-level">{s.level}%</div>
              </div>

              <div
                className="skill-bar"
                role="progressbar"
                aria-valuemin="0"
                aria-valuemax="100"
                aria-valuenow={s.level}
                title={`${s.name}: ${s.level}%`}
              >
                <div className="skill-fill" style={{ width: `${s.level}%` }} />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}