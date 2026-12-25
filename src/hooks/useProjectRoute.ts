import { useEffect, useRef, useState, type MouseEvent } from 'react'
import { flushSync } from 'react-dom'
import { projects } from '../data/projects'
import type { ProjectId } from '../types'

const projectInHash = () =>
  projects.find((project) => `#${project.id}` === location.hash)?.id ?? null

const cardFor = (id: ProjectId) =>
  document.querySelector<HTMLElement>(`[data-project="${id}"]`)

/**
 * Hash routing between the home page and the project pages. The figure of a project
 * travels between its card and its page with the View Transitions API, as long as it is on
 * screen at the start. Any other change of page is a cross-fade. Keyboard
 * navigation and reduced motion switch pages at once.
 */
export function useProjectRoute() {
  const [open, setOpen] = useState(projectInHash)
  /** The project whose card and page share a figure, during a transition. */
  const [travelling, setTravelling] = useState<ProjectId | null>(null)
  const homeScroll = useRef(0)
  /** The project whose card was clicked last, if the click was on a card. */
  const openedCard = useRef<string | undefined>(undefined)

  useEffect(() => {
    let current = projectInHash()
    let usedKeyboard = false
    const onKey = () => (usedKeyboard = true)
    const onPointer = () => (usedKeyboard = false)

    const showSection = (previous?: ProjectId | null) => {
      const section = location.hash.slice(1)
      if (section === 'home') return scrollTo({ top: 0, behavior: 'instant' })
      const target = section ? document.getElementById(section) : null
      // Leaving a project for the work section returns to that project's card.
      if (section === 'work' && previous) {
        if (openedCard.current === previous) scrollTo({ top: homeScroll.current, behavior: 'instant' })
        else cardFor(previous)?.scrollIntoView({ behavior: 'instant', block: 'center' })
      } else if (target) target.scrollIntoView({ behavior: 'instant' })
      else scrollTo({ top: homeScroll.current, behavior: 'instant' })
    }

    const onHashChange = () => {
      const next = projectInHash()
      const previous = current
      if (next === previous) return
      current = next

      const swap = () => {
        flushSync(() => setOpen(next))
        if (next) scrollTo({ top: 0, behavior: 'instant' })
        else {
          showSection(previous)
          history.scrollRestoration = 'auto'
        }
      }
      const moveFocus = () => {
        if (next) document.getElementById('project-title')?.focus({ preventScroll: true })
        else if (previous && (location.hash === '#work' || (!location.hash && openedCard.current === previous)))
          cardFor(previous)?.focus({ preventScroll: true })
      }

      const calm = matchMedia('(prefers-reduced-motion: reduce)').matches
      if (!document.startViewTransition || calm || usedKeyboard) {
        swap()
        return moveFocus()
      }

      const figure = !previous ? cardFor(next!) : next ? null : document.querySelector('.main-figure')
      const box = figure?.getBoundingClientRect()
      const onScreen = !!box && box.top < innerHeight && box.bottom > 0
      flushSync(() => setTravelling(onScreen ? (next ?? previous) : null))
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

  const rememberScroll = (event: MouseEvent) => {
    const target = event.target as Element
    openedCard.current = target.closest<HTMLElement>('[data-project]')?.dataset.project
    homeScroll.current = scrollY
    // This hook restores the position after a project page. Firefox would otherwise add its own.
    const hash = target.closest('a')?.hash
    if (projects.some((project) => `#${project.id}` === hash)) history.scrollRestoration = 'manual'
  }

  return { open, travelling, rememberScroll }
}
