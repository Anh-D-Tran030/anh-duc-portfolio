import { useEffect, useRef, useState, type CSSProperties } from 'react'
import type { Flow } from '../types'

const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches

/**
 * A process as a row of steps. A marker travels along it and either reaches the end or
 * is turned back at the gate. Positions are read once per run and only transforms move.
 */
export default function FlowDiagram({ flow }: { flow: Flow }) {
  const { steps, gate, pass, stop } = flow
  const rail = useRef<HTMLOListElement>(null)
  const dot = useRef<HTMLSpanElement>(null)
  const [run, setRun] = useState({ count: 0, passes: true })
  const [started, setStarted] = useState(false)
  const [finished, setFinished] = useState(-1)
  const done = finished === run.count
  const scenario = run.passes || !stop ? pass : stop
  const end = run.passes || gate === undefined ? steps.length - 1 : gate
  const colour = run.passes ? 'var(--ok)' : 'var(--no)'

  // The first run waits until the diagram is on screen.
  useEffect(() => {
    if (!rail.current) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        setStarted(true)
        observer.disconnect()
      },
      { threshold: 0.3 },
    )
    observer.observe(rail.current)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const marker = dot.current
    if (!started || !rail.current || !marker) return
    const items = [...rail.current.children] as HTMLElement[]
    const styles = getComputedStyle(document.documentElement)
    const token = (name: string) => styles.getPropertyValue(name).trim()
    const duration = token('--view')
    const step = calm() ? 0 : parseFloat(duration) * (duration.endsWith('ms') ? 1 : 1000)
    let live = true
    let animation: Animation | undefined

    items.forEach((item, i) => {
      item.classList.remove('lit')
      item.style.setProperty('--delay', `${i * step}ms`)
    })
    const frame = requestAnimationFrame(() =>
      items.forEach((item, i) => i <= end && item.classList.add('lit')),
    )

    const finish = () => {
      if (live) setFinished(run.count)
    }

    if (!step) {
      queueMicrotask(finish)
    } else {
      const at = items.map((item) => [item.offsetLeft, item.offsetTop])
      marker.style.background = 'var(--ink)'
      animation = marker.animate(
        at.slice(0, end + 1).map(([x, y], i) => ({
          transform: `translate(${x}px, ${y}px)`,
          opacity: 1,
          offset: i / end,
          easing: token('--move'),
        })),
        { duration: end * step },
      )
      animation.finished.then(
        () => {
          finish()
          if (!live || run.passes) return
          const [x, y] = at[end]
          const [fromX, fromY] = at[Math.max(0, end - 1)]
          const drop = fromX === x ? 0 : 26
          marker.style.background = 'var(--no)'
          animation = marker.animate(
            [
              { transform: `translate(${x}px, ${y}px)`, opacity: 1 },
              {
                transform: `translate(${x + (fromX - x) * 0.45}px, ${y + (fromY - y) * 0.45 + drop}px)`,
                opacity: 0,
              },
            ],
            { duration: step, easing: token('--out') },
          )
        },
        () => {},
      )
    }

    const onResize = () => animation?.finish()
    addEventListener('resize', onResize)
    return () => {
      live = false
      cancelAnimationFrame(frame)
      removeEventListener('resize', onResize)
      animation?.cancel()
    }
  }, [started, run, end])

  const choices = stop ? [pass, stop] : [pass]

  return (
    <figure className="flow">
      <figcaption>
        <h2>{flow.title}</h2>
        <div className="choices">
          {choices.map((choice) => (
            <button
              key={choice.action}
              type="button"
              aria-pressed={choice === scenario}
              onClick={() => setRun({ count: run.count + 1, passes: choice === pass })}
            >
              {choice.action}
            </button>
          ))}
        </div>
      </figcaption>
      <ol ref={rail} className="rail" style={{ '--n': steps.length } as CSSProperties}>
        {steps.map((step, i) => (
          <li
            key={step}
            data-gate={i === gate || undefined}
            style={
              {
                '--c': i === gate || (run.passes && i === end) ? colour : 'var(--ink)',
              } as CSSProperties
            }
          >
            {i === 0 && <span ref={dot} className="dot" aria-hidden="true" />}
            {step}
          </li>
        ))}
      </ol>
      <p
        className={done ? 'outcome show' : 'outcome'}
        style={{ '--c': colour } as CSSProperties}
        aria-live="polite"
      >
        {done && scenario.outcome}
      </p>
    </figure>
  )
}
