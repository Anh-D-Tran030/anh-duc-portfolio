import { useEffect, useRef, useSyncExternalStore, type PointerEvent } from 'react'
import { projects } from '../data/projects'
import { resumes } from '../data/resumes'
import { featured, site } from '../data/site'
import { light, SURE, type Status } from '../light/light'
import { POINTS } from '../light/network'

function describe(status: Status) {
  if (status.phase === 'training')
    return status.accuracy < 1
      ? `A small neural network is learning: ${Math.round(status.accuracy * 100)}% right`
      : 'All points right. It is still gaining confidence.'
  if (status.phase === 'trained')
    return `This light is a small neural network. It just trained in your browser and classifies ${Math.round(status.accuracy * POINTS)} of ${POINTS} points correctly. The colour fades where it is unsure.`
  return ''
}

export default function Hero() {
  const field = useRef<HTMLDivElement>(null)
  const dots = useRef<HTMLCanvasElement>(null)
  const note = useRef<HTMLDivElement>(null)
  const tip = useRef<HTMLDivElement>(null)
  const status = useSyncExternalStore(light.subscribe, light.getStatus)
  const text = describe(status)
  const project = projects.find(({ id }) => id === featured.project)
  const resume = resumes[0]

  useEffect(() => {
    if (!field.current || !dots.current || !note.current) return
    light.start()
    return light.mount(field.current, dots.current, note.current)
  }, [])

  // The light leans toward the pointer, and the network says how sure it is there.
  // This writes to the element directly, so moving the pointer never re-renders.
  const onPointerMove = (event: PointerEvent<HTMLElement>) => {
    if (event.pointerType !== 'mouse' || !field.current || !tip.current) return
    const box = field.current.getBoundingClientRect()
    const u = (event.clientX - box.left) / box.width
    const v = 1 - (event.clientY - box.top) / box.height
    light.aim({ u, v })

    const overContent = (event.target as Element).closest('a, button, .copy, .note')
    const reading = overContent ? null : light.read(u, v)
    tip.current.classList.toggle('on', reading !== null)
    if (!reading) return

    const sure = reading.confidence >= SURE
    const [swatch, label] = tip.current.children as unknown as HTMLElement[]
    swatch.style.background = sure ? `var(${reading.classA ? '--dot-a' : '--dot-b'})` : 'transparent'
    label.textContent = sure
      ? `${Math.min(99, Math.floor(reading.confidence * 100))}% sure`
      : 'Not sure, no answer'
    const hero = event.currentTarget.getBoundingClientRect()
    const x = Math.min(event.clientX - hero.left + 16, hero.width - 190)
    tip.current.style.transform = `translate(${x}px, ${event.clientY - hero.top + 18}px)`
  }

  const onPointerLeave = () => {
    tip.current?.classList.remove('on')
    light.aim(null)
  }

  return (
    <div id="hero" onPointerMove={onPointerMove} onPointerLeave={onPointerLeave}>
      <div ref={field} className="field" aria-hidden="true">
        <canvas ref={dots} />
      </div>

      <div className="copy">
        <p className="role">{site.role}</p>
        <h1>{site.name}</h1>
        <p className="pitch">{site.pitch}</p>
        <p className="about">{site.about}</p>
        <div className="actions">
          <a className="btn big" href="#work">
            View my work
          </a>
          {resume ? (
            <a className="btn big ghost" href={resume.href} download>
              {resume.label}
            </a>
          ) : (
            <a className="btn big ghost" href="#contact">
              Contact me
            </a>
          )}
        </div>
        <p className="quick">
          <a href={`mailto:${site.email}`}>Email</a>
          <a href={site.github}>GitHub</a>
          <a href={site.linkedin}>LinkedIn</a>
        </p>
      </div>

      <a className="featured" href={`#${featured.project}`}>
        <div className="qa">
          {featured.examples.map(({ question, answer, source }) => (
            <div key={question}>
              <p>{question}</p>
              <p className="answer">{answer}</p>
              <small>{source}</small>
            </div>
          ))}
        </div>
        <div className="featured-foot">
          <h2>{project?.title}</h2>
          <p>{featured.caption}</p>
        </div>
      </a>

      <div ref={note} className="note">
        <p className="note-full">{text}</p>
        {text && <p className="note-short">Lit by a small neural network, trained in your browser.</p>}
        {text && (
          <button
            type="button"
            aria-disabled={status.phase !== 'trained'}
            onClick={() => light.retrain()}
          >
            Train it again
          </button>
        )}
      </div>

      <div ref={tip} className="tip" aria-hidden="true">
        <i />
        <span />
      </div>
    </div>
  )
}
