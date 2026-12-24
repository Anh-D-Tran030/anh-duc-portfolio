import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { projectCrops } from '../light/crops'
import LitCanvas from '../light/LitCanvas'
import type { ProjectId } from '../types'
import Banner from './Banner'

/** Position in a staggered sequence, read by the CSS. */
const order = (i: number) => ({ '--i': i }) as CSSProperties
const barHeight = (percent: number) => ({ '--h': percent }) as CSSProperties

const Tick = () => (
  <svg viewBox="0 0 16 16">
    <path d="M3.5 8.5l3 3 6-7" />
  </svg>
)

const pictures: Record<ProjectId, ReactNode> = {
  vaylo: (
    <div className="pane checks">
      <p>Before the assistant answers</p>
      {['Project access', 'Document eligibility', 'Citations valid'].map((check, i) => (
        <span key={check} style={order(i)}>
          <i>
            <Tick />
          </i>
          {check}
        </span>
      ))}
    </div>
  ),
  'operational-rag': (
    <div className="sources">
      <div>
        {['Procedures', 'Compliance', 'Shift data'].map((source) => (
          <span key={source} className="pane">
            {source}
          </span>
        ))}
      </div>
      <svg viewBox="0 0 60 150" preserveAspectRatio="none">
        <path pathLength="1" d="M0 23C34 23 26 75 60 75" />
        <path pathLength="1" d="M0 75H60" />
        <path pathLength="1" d="M0 127C34 127 26 75 60 75" />
      </svg>
      <div className="pane cited">
        <b>450 patrons</b>
        <small>Compliance, section 1</small>
      </div>
    </div>
  ),
  uniform: (
    <div className="extraction">
      <div className="paper">
        <strong>Equipment request</strong>
        {[
          ['Name', 'M. Nguyen'],
          ['Item', 'Projector'],
        ].map(([label, value], i) => (
          <span key={label} style={order(i)}>
            {label} <b>{value}</b>
          </span>
        ))}
      </div>
      <pre className="pane">{`{
  "template": "equipment_request",
  "name": "M. Nguyen",
  "item": "Projector"
}`}</pre>
    </div>
  ),
  'drone-navigation': (
    <div className="columns">
      <div className="best" style={barHeight(90)}>
        <b>90%</b>
        <small>success at 300k steps</small>
      </div>
      <div className="pane" style={barHeight(46)}>
        <b>46%</b>
        <small>at 500k steps</small>
      </div>
    </div>
  ),
  'job-agent': (
    <div className="paper draft">
      <strong>Skills in this draft</strong>
      <ul>
        {['Python', 'FastAPI', 'Docker'].map((skill, i) => (
          <li key={skill} style={order(i)}>
            <Tick />
            {skill}
          </li>
        ))}
        <li className="flag" style={order(3)}>
          Kubernetes
        </li>
      </ul>
      <p>Kubernetes is not in the profile, so that claim is rejected.</p>
    </div>
  ),
  'mlops-loop': (
    <div className="pane pipeline">
      {[
        ['pass', 'Lint', 'Passed'],
        ['pass', 'Tests', 'Passed'],
        ['fail', 'Quality score', 'Below 0.7'],
        ['skip', 'Publish image', 'Not run'],
      ].map(([state, step, result], i) => (
        <span key={step} className={state} style={order(i)}>
          <i />
          {step}
          <em>{result}</em>
        </span>
      ))}
    </div>
  ),
}

interface Props {
  id: ProjectId
  /** Skips the entrance, for a picture that has already been seen. */
  settled?: boolean
  /** Adds the strip that replaces the picture on phones. */
  banner?: boolean
  transitionName?: string
}

/** A project's picture. Its entrance plays once, when it is first in view. */
export default function Showcase({ id, settled = false, banner = false, transitionName }: Props) {
  const ref = useRef<HTMLDivElement>(null)
  const [seen, setSeen] = useState(settled)

  useEffect(() => {
    if (seen || !ref.current) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setSeen(true)
      },
      { threshold: 0.45 },
    )
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [seen])

  return (
    <div
      ref={ref}
      className={seen ? 'showcase seen' : 'showcase'}
      style={{ viewTransitionName: transitionName }}
      aria-hidden="true"
    >
      <LitCanvas view={projectCrops[id]} width={720} height={400} />
      {pictures[id]}
      {banner && <Banner id={id} />}
    </div>
  )
}
