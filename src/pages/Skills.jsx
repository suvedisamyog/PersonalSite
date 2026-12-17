import { EDUCATION, SKILLS } from '../data.js';
import { CapIcon } from '../components/Icons.jsx';
import PageHeader from '../components/PageHeader.jsx';

export default function Skills() {
  return (
    <div className="skills">
      <PageHeader
        index="03"
        title="Skills & Education"
        subtitle="The stack I work with day to day."
      />

      <div className="skills-grid">
        {SKILLS.map((s) => (
          <section key={s.group} className="card skill-card">
            <h2 className="card-title">{s.group}</h2>
            <ul className="tag-list">
              {s.items.map((item) => (
                <li key={item} className="tag">
                  {item}
                </li>
              ))}
              {s.basic?.map((item) => (
                <li key={item} className="tag tag--basic" title="Basic familiarity">
                  {item} <span className="tag-note">basic</span>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      <h2 className="section-label mono">
        <span className="muted">//</span> education
      </h2>
      {EDUCATION.map((e) => (
        <article key={e.degree} className="card edu-card">
          <span className="xp-icon" aria-hidden="true">
            <CapIcon size={20} />
          </span>
          <div className="edu-text">
            <h3 className="edu-degree">{e.degree}</h3>
            <p className="edu-school muted">{e.school}</p>
          </div>
          <span className="tag tag--accent">{e.score}</span>
        </article>
      ))}
    </div>
  );
}
