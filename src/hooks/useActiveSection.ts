import { useEffect, useState } from 'react'

const SECTIONS = ['hero', 'work', 'experience', 'tools', 'contact'] as const
export type Section = (typeof SECTIONS)[number]

/** The section that crosses the middle of the screen. */
export function useActiveSection() {
  const [active, setActive] = useState<Section>('hero')
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id as Section)
        }),
      { rootMargin: '-45% 0px -54%' },
    )
    SECTIONS.forEach((id) => {
      const section = document.getElementById(id)
      if (section) observer.observe(section)
    })
    return () => observer.disconnect()
  }, [])
  return active
}
