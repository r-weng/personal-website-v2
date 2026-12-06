import { useEffect, useRef, useState } from 'react'
import { sections, type SectionId } from '../content'
import { useStore } from '../store'
import { SectionBody } from './Sections'

/** Chunky card that pops in beside (desktop) or below (mobile) the object the camera flew to. */
export function Panel() {
  const active = useStore((s) => s.active)
  const close = useStore((s) => s.close)
  // Keep the last section mounted while the panel animates out.
  const [shown, setShown] = useState<SectionId | null>(active)
  const headingRef = useRef<HTMLHeadingElement>(null)
  if (active && active !== shown) setShown(active)

  useEffect(() => {
    if (active) headingRef.current?.focus({ preventScroll: true })
  }, [active])

  const meta = sections.find((s) => s.id === shown)

  return (
    <section
      className={`panel${active ? ' is-open' : ''}`}
      aria-hidden={!active}
      aria-labelledby="panel-title"
      inert={!active}
      onTransitionEnd={() => {
        if (!active) setShown(null)
      }}
    >
      {shown && meta && (
        <>
          <div className="panel-head">
            <h2 id="panel-title" ref={headingRef} tabIndex={-1}>
              {meta.label}
            </h2>
            <button className="panel-close" onClick={close} aria-label="Close">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
          </div>
          <div className="panel-body" key={shown}>
            <SectionBody id={shown} />
          </div>
        </>
      )}
    </section>
  )
}
