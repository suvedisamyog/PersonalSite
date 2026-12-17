import { PROJECTS } from '../data.js';
import { ExternalIcon, GitHubIcon } from '../components/Icons.jsx';
import PageHeader from '../components/PageHeader.jsx';

export default function Projects() {
  return (
    <div className="projects">
      <PageHeader
        index="04"
        title="Projects"
        subtitle="Selected software projects and the tools used to build them."
      />

      <div className="project-grid">
        {PROJECTS.map((p) => {
          const hasLinks = Boolean(p.links?.github || p.links?.demo);
          return (
            <article key={p.id} className="card project-card">
              <div className="project-body">
                <h2 className="project-title">{p.title}</h2>
                <p className="project-desc">{p.description}</p>

                <ul className="tag-list project-tools" aria-label="Tools used">
                  {p.tools.map((tool) => (
                    <li key={tool} className="tag">
                      {tool}
                    </li>
                  ))}
                </ul>

                {hasLinks && (
                  <div className="project-links">
                    {p.links.github && (
                      <a
                        className="btn btn--sm"
                        href={p.links.github}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <GitHubIcon size={14} /> GitHub
                      </a>
                    )}
                    {p.links.demo && (
                      <a
                        className="btn btn--sm btn--primary"
                        href={p.links.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <ExternalIcon size={14} /> Live Demo
                      </a>
                    )}
                  </div>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
