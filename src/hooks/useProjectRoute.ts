import { useEffect, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { projects } from '../data/projects'
import type { ProjectId } from '../types'

const projectInHash = () =>
  projects.find((project) => `#${project.id}` === location.hash)?.id ?? null

const cardFor = (id: ProjectId) =>
  document.querySelector<HTMLElement>(`[data-project="${id}"]`)

/**
 * Hash routing between the home page and the project pages. The picture and title of a
 * project travel between its card and its page with the View Transitions API. Keyboard
 * navigation and reduced motion switch pages at once.
 */
export function useProjectRoute() {
  const [open, setOpen] = useState(projectInHash)
  /** The card that shares its picture and title with a project page, during a transition. */
  const [travelling, setTravelling] = useState<ProjectId | null>(null)
  const homeScroll = useRef(0)

  useEffect(() => {
    let current = projectInHash()
    let usedKeyboard = false
    const onKey = () => (usedKeyboard = true)
    const onPointer = () => (usedKeyboard = false)

    const showSection = () => {
      const section = location.hash.slice(1)
      if (section === 'home') return scrollTo({ top: 0, behavior: 'instant' })
      const target = section ? document.getElementById(section) : null
      // Return to the card that was opened, unless that was above the work section.
      const top = target ? target.getBoundingClientRect().top + scrollY : 0
      if (section === 'work' && homeScroll.current >= top)
        scrollTo({ top: homeScroll.current, behavior: 'instant' })
      else if (target) target.scrollIntoView({ behavior: 'instant' })
      else scrollTo({ top: homeScroll.current, behavior: 'instant' })
    }

    const onHashChange = () => {
      const next = projectInHash()
      const previous = current
      if (next === previous) return
      current = next

      const swap = () => {
        flushSync(() => {
          setOpen(next)
          setTravelling(next ? null : previous)
        })
        if (next) scrollTo({ top: 0, behavior: 'instant' })
        else showSection()
      }
      const moveFocus = () => {
        if (next) document.getElementById('project-title')?.focus({ preventScroll: true })
        else if (previous && (!location.hash || location.hash === '#work'))
          cardFor(previous)?.focus({ preventScroll: true })
      }

      const calm = matchMedia('(prefers-reduced-motion: reduce)').matches
      if (!document.startViewTransition || calm || usedKeyboard) {
        swap()
        flushSync(() => setTravelling(null))
        return moveFocus()
      }

      if (next && !previous) {
        const top = cardFor(next)?.getBoundingClientRect().top ?? Infinity
        if (top < innerHeight) flushSync(() => setTravelling(next))
      }
      const transition = document.startViewTransition(swap)
      transition.updateCallbackDone.then(moveFocus)
      transition.finished.finally(() => {
        if (current === next) setTravelling(null)
      })
    }

    if (!current && location.hash) showSection()
    addEventListener('keydown', onKey, true)
    addEventListener('pointerdown', onPointer, true)
    addEventListener('hashchange', onHashChange)
    return () => {
      removeEventListener('keydown', onKey, true)
      removeEventListener('pointerdown', onPointer, true)
      removeEventListener('hashchange', onHashChange)
    }
  }, [])

  const rememberScroll = () => {
    homeScroll.current = scrollY
  }

  return { open, travelling, rememberScroll }
}
