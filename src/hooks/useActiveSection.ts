import { useEffect, useState } from 'react'

const SECTIONS = ['hero', 'work', 'vaylo', 'about', 'more', 'experience', 'tools', 'contact'] as const
export type Section = (typeof SECTIONS)[number]

/** The section that crosses the middle of the screen. */
export function useActiveSection() {
  const [active, setActive] = useState<Section>('hero')
  useEffect(() => {
    const crossing = new Set<string>()
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(({ target, isIntersecting }) =>
          isIntersecting ? crossing.add(target.id) : crossing.delete(target.id),
        )
        const section = SECTIONS.find((id) => crossing.has(id))
        if (section) setActive(section)
      },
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
