import { sections } from '../content'
import { SectionBody } from './Sections'

/** Plain page for browsers without WebGL. Same content, no 3D. */
export function Fallback() {
  return (
    <main className="fallback">
      <h1>Rui Weng</h1>
      {sections.map((s) => (
        <section key={s.id} className="fallback-section" aria-labelledby={`fb-${s.id}`}>
          <h2 id={`fb-${s.id}`}>{s.label}</h2>
          <SectionBody id={s.id} />
        </section>
      ))}
    </main>
  )
}
