import { useEffect, useMemo, useRef, useState } from 'react';
import { CONTACT_TOPICS, LINKS, PROFILE } from '../data.js';
import {
  CheckIcon,
  CopyIcon,
  GitHubIcon,
  GlobeIcon,
  LinkedInIcon,
  MailIcon,
  WhatsAppIcon,
} from '../components/Icons.jsx';
import PageHeader from '../components/PageHeader.jsx';

const enc = encodeURIComponent;
const MAX_LEN = 1500;

function compose({ name, topic, message }) {
  const who = name.trim();
  const body = [
    'Hi Samyog,',
    '',
    message.trim() || 'I came across your portfolio and would like to connect.',
    '',
    `— ${who || 'A visitor'}`,
  ].join('\n');
  const subject = `${topic}${who ? ` — from ${who}` : ''} (via ${PROFILE.domain})`;
  return { body, subject };
}

const CHANNELS = [
  {
    id: 'whatsapp',
    label: 'whatsapp',
    value: LINKS.whatsappUsername   ,
    href: `https://wa.me/${LINKS.whatsappUsername}`,
    copyValue: LINKS.whatsappUsername,
    copyLabel: 'WhatsApp username',
    Icon: WhatsAppIcon,
    iconSize: 18,
    iconClass: 'channel-icon--whatsapp',
    external: true,
  },
  {
    id: 'email',
    label: 'email',
    value: LINKS.email,
    href: `mailto:${LINKS.email}`,
    copyValue: LINKS.email,
    copyLabel: 'email address',
    Icon: MailIcon,
    iconSize: 18,
    external: false,
  },
  {
    id: 'linkedin',
    label: 'linkedin',
    value: `in/${LINKS.linkedinHandle}`,
    href: LINKS.linkedin,
    copyValue: LINKS.linkedin,
    copyLabel: 'LinkedIn URL',
    Icon: LinkedInIcon,
    iconSize: 16,
    external: true,
  },
  {
    id: 'github',
    label: 'github',
    value: `@${LINKS.githubHandle}`,
    href: LINKS.github,
    copyValue: LINKS.github,
    copyLabel: 'GitHub URL',
    Icon: GitHubIcon,
    iconSize: 17,
    external: true,
  },
  {
    id: 'profile',
    label: 'profile',
    value: PROFILE.domain,
    href: LINKS.profile,
    copyValue: LINKS.profile,
    copyLabel: 'profile URL',
    Icon: GlobeIcon,
    iconSize: 17,
    external: true,
  },
];

export default function Contact() {
  const [form, setForm] = useState({ name: '', topic: CONTACT_TOPICS[0], message: '' });
  const [copiedId, setCopiedId] = useState(null);
  const copyTimer = useRef(null);

  useEffect(() => () => clearTimeout(copyTimer.current), []);

  const { body, subject } = useMemo(() => compose(form), [form]);

  const whatsappHref = `https://wa.me/?text=${enc(`*${form.topic}*\n\n${body}`)}`;
  const gmailHref = `https://mail.google.com/mail/?view=cm&fs=1&to=${enc(
    LINKS.email
  )}&su=${enc(subject)}&body=${enc(body)}`;
  const mailtoHref = `mailto:${LINKS.email}?subject=${enc(subject)}&body=${enc(body)}`;

  const update = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const copyValue = async (id, text) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
    setCopiedId(id);
    clearTimeout(copyTimer.current);
    copyTimer.current = setTimeout(() => setCopiedId(null), 1800);
  };

  return (
    <div className="contact">
      <PageHeader
        index="05"
        title="Contact"
        subtitle="Compose a message once, then send it on WhatsApp or Gmail with one click."
      />

      <div className="contact-grid">
        <form className="card composer" onSubmit={(e) => e.preventDefault()} noValidate>
          <div className="field-row">
            <label className="field">
              <span className="field-label mono">name</span>
              <input
                type="text"
                value={form.name}
                onChange={update('name')}
                placeholder="Your name"
                autoComplete="name"
                maxLength={80}
              />
            </label>
            <label className="field">
              <span className="field-label mono">topic</span>
              <select value={form.topic} onChange={update('topic')}>
                {CONTACT_TOPICS.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <label className="field">
            <span className="field-label mono">
              message
              <span className="field-count muted">
                {form.message.length}/{MAX_LEN}
              </span>
            </span>
            <textarea
              value={form.message}
              onChange={update('message')}
              placeholder="Tell me about the role, project or idea…"
              rows={5}
              maxLength={MAX_LEN}
            />
          </label>

          <details className="preview">
            <summary className="mono">preview message</summary>
            <pre>{`Subject: ${subject}\n\n${body}`}</pre>
          </details>

          <div className="send-row">
            <a
              className="btn btn--whatsapp"
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
            >
              <WhatsAppIcon size={16} /> Send via WhatsApp
            </a>
            <a className="btn btn--primary" href={gmailHref} target="_blank" rel="noopener noreferrer">
              <MailIcon size={16} /> Send via Gmail
            </a>
          </div>
          <p className="send-alt muted">
            Prefer your own mail app? <a href={mailtoHref}>Open in default email client</a>.
          </p>
        </form>

        <aside className="channels" aria-label="Direct contact channels">
          {CHANNELS.map((ch) => {
            const isCopied = copiedId === ch.id;
            const { Icon } = ch;
            return (
              <div key={ch.id} className="card channel">
                <span className={`channel-icon${ch.iconClass ? ` ${ch.iconClass}` : ''}`}>
                  <Icon size={ch.iconSize} />
                </span>
                <span className="channel-text">
                  <span className="channel-label mono">{ch.label}</span>
                  <a
                    className="channel-value channel-link"
                    href={ch.href}
                    target={ch.external ? '_blank' : undefined}
                    rel={ch.external ? 'noopener noreferrer' : undefined}
                  >
                    {ch.value}
                  </a>
                  {ch.sub && <span className="channel-sub muted">{ch.sub}</span>}
                </span>
                <button
                  type="button"
                  className={`icon-btn${isCopied ? ' is-copied' : ''}`}
                  onClick={() => copyValue(ch.id, ch.copyValue)}
                  aria-label={isCopied ? `${ch.copyLabel} copied` : `Copy ${ch.copyLabel}`}
                  title={isCopied ? 'Copied!' : `Copy ${ch.copyLabel}`}
                >
                  {isCopied ? <CheckIcon size={16} /> : <CopyIcon size={16} />}
                </button>
              </div>
            );
          })}

          <p className="channels-note muted">
            Remote / Global · On-site in Kathmandu, Nepal
          </p>
        </aside>
      </div>
    </div>
  );
}
