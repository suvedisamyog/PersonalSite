import { EXPERIENCE } from '../data.js';
import { BriefcaseIcon, ExternalIcon } from '../components/Icons.jsx';
import PageHeader from '../components/PageHeader.jsx';

export default function Experience() {
  return (
    <div className="experience">
      <PageHeader
        index="02"
        title="Experience"
        subtitle="Core plugin engineering, third-party integrations, and ecosystem compatibility."
      />

      <div className="xp-list">
        {EXPERIENCE.map((xp) => (
          <article key={xp.company} className="card xp-card">
            <header className="xp-head">
              <span className="xp-icon" aria-hidden="true">
                <BriefcaseIcon size={20} />
              </span>
              <div className="xp-titles">
                <h2 className="xp-company">{xp.company}</h2>
                <p className="xp-product">
                  <a href={xp.productUrl} target="_blank" rel="noopener noreferrer">
                    {xp.product} <ExternalIcon size={13} />
                  </a>
                </p>
              </div>
              <span className="tag xp-role">{xp.role}</span>
            </header>

            {xp.summary && <p className="xp-summary">{xp.summary}</p>}

            <ul className="xp-points">
              {xp.points.map((p) => (
                <li key={p.lead}>
                  <strong>{p.lead}</strong>
                  {p.text}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </div>
  );
}
