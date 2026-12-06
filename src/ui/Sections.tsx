import { about, contact, experience, projects, type SectionId } from '../content'

/** Section bodies, shared by the panel and the no-WebGL fallback page. */
export function SectionBody({ id }: { id: SectionId }) {
  switch (id) {
    case 'about':
      return (
        <div className="stack">
          <p className="lead">Hi, I'm {about.name}.</p>
          {about.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      )
    case 'projects':
      return (
        <ul className="cards">
          {projects.map((p) => (
            <li key={p.title} className="card">
              <h3>
                {p.title}
                {p.badge && <span className="badge">{p.badge}</span>}
              </h3>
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
          <ul className="links">
            {contact.links.map((l) => (
              <li key={l.label}>
                <a className="pill-link" href={l.href} target={l.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )
  }
}
