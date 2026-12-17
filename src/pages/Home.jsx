import { useEffect, useState } from 'react';
import { LINKS, PROFILE } from '../data.js';
import {
  ArrowRightIcon,
  GitHubIcon,
  GlobeIcon,
  LinkedInIcon,
  MapPinIcon,
} from '../components/Icons.jsx';

export default function Home({ goToId, theme }) {
  const photoPath = theme === 'light' ? PROFILE.photoLight : PROFILE.photo;
  const photoSrc = `${import.meta.env.BASE_URL}${photoPath}`;
  const [photoOk, setPhotoOk] = useState(true);

  useEffect(() => {
    setPhotoOk(true);
  }, [photoSrc]);

  return (
    <div className="home">
      <div className="home-text">
        <p className="eyebrow mono">
          <span className="status-dot" aria-hidden="true" /> Available for work
        </p>

        <h1 className="home-name">
          Hi, I&apos;m <span className="nowrap accent">{PROFILE.name}.</span>
          </h1>

        <ul className="role-list" aria-label="Roles">
          {PROFILE.roles.map((r) => (
            <li key={r} className="tag tag--lg">
              {r}
            </li>
          ))}
        </ul>

        <p className="lead">
          I build scalable WordPress plugins, custom third-party API integrations, payment workflows, and full-stack web applications. Experienced in engineering production features used across thousands of sites—from CRM pipelines and WooCommerce block integrations to object-oriented PHP backends.
        </p>

        <div className="availability">
          <p className="availability-title">{PROFILE.availability}</p>
          <ul className="availability-list">
            <li>
              <GlobeIcon size={16} /> Remote / Global
            </li>
            <li>
              <MapPinIcon size={16} /> On-site in Kathmandu, Nepal
            </li>
          </ul>
        </div>

        <div className="cta-row">
          <button type="button" className="btn accent" onClick={() => goToId('contact')}>
            Get in touch <ArrowRightIcon size={16} />
          </button>
          <a className="btn" href={LINKS.github} target="_blank" rel="noopener noreferrer">
            <GitHubIcon size={16} /> GitHub
          </a>
          <a className="btn" href={LINKS.linkedin} target="_blank" rel="noopener noreferrer">
            <LinkedInIcon size={15} /> LinkedIn
          </a>
        </div>
      </div>

      <figure className="avatar">
        {photoOk ? (
          <img
            src={photoSrc}
            alt={PROFILE.photoAlt}
            width="420"
            height="520"
            decoding="async"
            onError={() => setPhotoOk(false)}
          />
        ) : (
          <div className="avatar-fallback" role="img" aria-label={PROFILE.name}>
            SS
          </div>
        )}
        <figcaption className="avatar-caption mono">
          <span className="muted">~/</span>
          {PROFILE.domain}
        </figcaption>
      </figure>
    </div>
  );
}
