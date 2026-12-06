import { about, contact, experience, projects, type SectionId } from '../content'

/** Section bodies, shared by the panel and the no-WebGL fallback page. */
export function SectionBody({ id }: { id: SectionId }) {
  switch (id) {
    case 'about':
      return (
        <div className="stack">
          <p className="lead">Hi, I'm Rui.</p>
          {about.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
          <ContactLinks />
        </div>
      )
    case 'projects':
      return (
        <ul className="cards">
          {projects.map((p) => (
            <li key={p.title} className="card">
              <div className="card-head">
                <h3>
                  {p.title}
                  {p.badge && (
                    <span className="badge" role="img" aria-label={p.badge} data-tip={p.badge} tabIndex={0}>
                      <CrownIcon />
                    </span>
                  )}
                </h3>
                {p.github && (
                  <a className="card-icon" href={p.github} target="_blank" rel="noreferrer" aria-label={`${p.title} on GitHub`}>
                    <GitHubIcon />
                  </a>
                )}
              </div>
              <p>{p.description}</p>
              <ul className="tags" aria-label="Built with">
                {p.tags.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      )
    case 'experience':
      return (
        <ol className="timeline">
          {experience.map((r) => (
            <li key={r.org + r.title}>
              <p className="dates">{r.dates}</p>
              <h3>{r.title}</h3>
              <p className="org">{r.org}</p>
              <p>{r.description}</p>
            </li>
          ))}
        </ol>
      )
    case 'contact':
      return (
        <div className="stack">
          <p>{contact.blurb}</p>
          <ContactLinks />
        </div>
      )
  }
}

function GitHubIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 .5C5.65.5.5 5.65.5 12a11.5 11.5 0 0 0 7.86 10.92c.58.1.79-.25.79-.56v-2c-3.2.7-3.87-1.37-3.87-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.28 1.19-3.08-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.8 1.19 1.83 1.19 3.08 0 4.41-2.7 5.38-5.26 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  )
}

function CrownIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" aria-hidden="true">
      <path d="M3 8l4.5 4L12 5l4.5 7L21 8l-2 10H5L3 8Z" />
    </svg>
  )
}

function MailIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2.5" y="4.5" width="19" height="15" rx="3" />
      <path d="m3.5 6.5 8.5 6.5 8.5-6.5" />
    </svg>
  )
}

function LinkedInIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M4.98 3.5a2.48 2.48 0 1 1 0 4.96 2.48 2.48 0 0 1 0-4.96ZM3 9.75h4v11.75H3V9.75Zm6.5 0h3.83v1.6h.06c.53-1 1.84-2.06 3.79-2.06 4.05 0 4.8 2.66 4.8 6.13v6.08h-4v-5.39c0-1.29-.02-2.94-1.79-2.94-1.8 0-2.07 1.4-2.07 2.85v5.48h-4V9.75Z" />
    </svg>
  )
}

/** Email, GitHub and LinkedIn as icon buttons: at the end of About, and the whole of Contact. */
function ContactLinks() {
  return (
    <ul className="links">
      {contact.links.map((l) => (
        <li key={l.label}>
          <a
            className="icon-link"
            href={l.href}
            target={l.href.startsWith('http') ? '_blank' : undefined}
            rel="noreferrer"
            aria-label={l.label}
            data-tip={l.label}
          >
            {l.icon === 'email' ? <MailIcon /> : l.icon === 'github' ? <GitHubIcon /> : <LinkedInIcon />}
          </a>
        </li>
      ))}
    </ul>
  )
}
