import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { resumes } from '../data/resumes'
import { site } from '../data/site'
import type { Section } from '../hooks/useActiveSection'

/** Sections that light up another section's link. */
const PARENT: Partial<Record<Section, Section>> = { vaylo: 'work', more: 'about', tools: 'experience' }

const LINKS = [
  { id: 'work', label: 'Work' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
] as const

export default function Header({ active }: { active: Section }) {
  const top = useRef<HTMLDivElement>(null)
  const nav = useRef<HTMLElement>(null)
  const marker = useRef<HTMLSpanElement>(null)
  const [raised, setRaised] = useState(false)
  const [away, setAway] = useState(false)
  const current = PARENT[active] ?? active
  const resume = resumes[0]

  useEffect(() => {
    if (!top.current) return
    const observer = new IntersectionObserver(([entry]) => setRaised(!entry.isIntersecting))
    observer.observe(top.current)
    return () => observer.disconnect()
  }, [])

  // On phones the header leaves while reading down and returns on the way up.
  useEffect(() => {
    let last = scrollY
    const onScroll = () => {
      const moved = scrollY - last
      if (scrollY > 80 && Math.abs(moved) < 8) return
      last = scrollY
      setAway(scrollY > 80 && moved > 0)
    }
    addEventListener('scroll', onScroll, { passive: true })
    return () => removeEventListener('scroll', onScroll)
  }, [])

  // One marker slides to the section being read. It is 100px wide and scaled to fit.
  useLayoutEffect(() => {
    const links = nav.current?.querySelectorAll<HTMLElement>('[data-section]')
    if (!links) return
    const place = () => {
      const link = [...links].find((l) => l.dataset.section === current && l.offsetWidth)
      if (!marker.current) return
      marker.current.style.opacity = link ? '1' : '0'
      if (link)
        marker.current.style.transform = `translateX(${link.offsetLeft}px) scaleX(${link.offsetWidth / 100})`
    }
    place()
    const observer = new ResizeObserver(place)
    if (nav.current) observer.observe(nav.current)
    links.forEach((link) => observer.observe(link))
    return () => observer.disconnect()
  }, [current])

  return (
    <>
      <div ref={top} className="page-top" />
      <header className={raised ? 'raised' : undefined} data-away={away || undefined}>
        <nav ref={nav} className="wrap" aria-label="Main">
          <span ref={marker} className="marker" />
          <a className="me" href="#home">
            {site.name}
          </a>
          {LINKS.map(({ id, label }) => (
            <a
              key={id}
              href={`#${id}`}
              data-section={id}
              aria-current={current === id ? 'true' : undefined}
            >
              {label}
            </a>
          ))}
          {resume ? (
            <a className="btn" href={resume.href} download>
              Resume
            </a>
          ) : (
            <a className="btn" href={`mailto:${site.email}`}>
              Email me
            </a>
          )}
        </nav>
      </header>
    </>
  )
}
