import { useEffect, useRef, useState, type CSSProperties, type PointerEvent, type ReactNode } from 'react'
import { checkpoints, coverage, SELECTED, tokens } from '../data/evidence'
import type { ProjectId } from '../types'

const LAST = checkpoints[checkpoints.length - 1]
const place = (steps: number, percent: number) =>
  ({ left: `${(steps / LAST.steps) * 100}%`, top: `${100 - percent}%` }) as CSSProperties
const line = (key: 'success' | 'collision') =>
  checkpoints.map((c, i) => `${i ? 'L' : 'M'}${(c.steps / LAST.steps) * 100} ${100 - c[key]}`).join('')
const steps = (thousands: number) => (thousands ? `${thousands},000` : '0')

function Coverage() {
  const total = coverage.answered + coverage.refused
  return (
    <div className="coverage">
      <p>A deliberately bad test run: {total} answerable questions</p>
      <div className="questions">
        {Array.from({ length: total }, (_, i) => (
          <i key={i} className={i < coverage.answered ? 'answered' : undefined} />
        ))}
      </div>
      <ul className="key">
        <li>
          <i className="answered" />
          {coverage.answered} answered
        </li>
        <li>
          <i />
          {coverage.refused} refused, never scored
        </li>
      </ul>
      <dl>
        <div>
          <dt>Average score</dt>
          <dd>100%</dd>
          <dd>Passed</dd>
        </div>
        <div>
          <dt>Questions answered</dt>
          <dd>{Math.round((coverage.answered / total) * 100)}%</dd>
          <dd>Not required</dd>
        </div>
      </dl>
    </div>
  )
}

function Checkpoints({ interactive }: { interactive: boolean }) {
  const [at, setAt] = useState<number | null>(null)
  const point = at === null ? null : checkpoints[at]
  const read = (event: PointerEvent<HTMLElement>) => {
    const box = event.currentTarget.getBoundingClientRect()
    const nearest = Math.round(((event.clientX - box.left) / box.width) * (checkpoints.length - 1))
    setAt(Math.max(0, Math.min(checkpoints.length - 1, nearest)))
  }
  return (
    <div className="chart">
      <ul className="key">
        <li>
          <i className="success" />
          Success
        </li>
        <li>
          <i className="collision" />
          Collision
        </li>
      </ul>
      <div
        className="plot"
        onPointerMove={interactive ? read : undefined}
        onPointerDown={interactive ? read : undefined}
        onPointerLeave={interactive ? (event) => event.pointerType === 'mouse' && setAt(null) : undefined}
      >
        {[0, 50, 100].map((percent) => (
          <span key={percent} className="grid-line" style={{ top: `${100 - percent}%` }}>
            <em>{percent}%</em>
          </span>
        ))}
        <span className="chosen" style={{ left: `${((point?.steps ?? SELECTED) / LAST.steps) * 100}%` }} />
        <svg viewBox="0 0 100 100" preserveAspectRatio="none">
          <path className="collision" d={line('collision')} />
          <path className="success" d={line('success')} />
        </svg>
        {(point ? [point] : [checkpoints.find((c) => c.steps === SELECTED)!, LAST]).map((c) => (
          <span key={c.steps}>
            <i className="success" style={place(c.steps, c.success)} />
            <i className="collision" style={place(c.steps, c.collision)} />
          </span>
        ))}
        {!point && (
          <>
            <b className="over" style={place(SELECTED, 90)}>
              90%
            </b>
            <b className="upper" style={place(LAST.steps, LAST.success)}>
              46%
            </b>
            <b className="lower" style={place(LAST.steps, LAST.collision)}>
              42%
            </b>
          </>
        )}
      </div>
      <p className="axis">
        <span>0</span>
        <span style={{ left: '60%' }}>300,000</span>
        <span>500,000</span>
      </p>
      <p className="reading">
        {point
          ? `${steps(point.steps)} steps: ${point.success}% success, ${point.collision}% collision`
          : 'Training steps on Medium'}
      </p>
    </div>
  )
}

/** The chart's numbers for screen readers. */
const CheckpointTable = () => (
  <div className="unseen">
    <table>
      <caption>Medium checkpoints</caption>
      <thead>
        <tr>
          <th scope="col">Training steps</th>
          <th scope="col">Success</th>
          <th scope="col">Collision</th>
        </tr>
      </thead>
      <tbody>
        {checkpoints.map((c) => (
          <tr key={c.steps}>
            <th scope="row">{steps(c.steps)}</th>
            <td>{c.success}%</td>
            <td>{c.collision}%</td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
)

/** Marks in reading order, with each field name followed by its value. */
const marks = (() => {
  const total = tokens.none + tokens.name + tokens.value
  const row: ('none' | 'name' | 'value')[] = Array(total).fill('none')
  for (let i = 0; i < tokens.name; i++) {
    const start = 3 + i * 18 + ((i * 7) % 5)
    row[start] = 'name'
    if (i < tokens.value) row[start + 1] = 'value'
  }
  return row
})()

function Tokens() {
  return (
    <div className="tokens">
      <p>How the training tokens were labelled</p>
      <div className="marks">
        {marks.map((kind, i) => (
          <i key={i} className={kind} />
        ))}
      </div>
      <ul className="key">
        <li>
          <i className="none" />
          89% no label
        </li>
        <li>
          <i className="name" />
          6% field names
        </li>
        <li>
          <i className="value" />
          5% values
        </li>
      </ul>
    </div>
  )
}

const figures: Record<ProjectId, { label: string; draw: (interactive: boolean) => ReactNode; caption: string }> = {
  'operational-rag': {
    label:
      'Of 23 questions with known answers, 1 was answered and 22 were refused and never scored. The average score was 100% and the run passed.',
    draw: () => <Coverage />,
    caption: 'A test case I built to probe the evaluation. It is not the system’s real score.',
  },
  'drone-navigation': {
    label:
      'Line chart of success and collision rate on Medium. Success peaks at 90% at 300,000 steps and falls to 46% at 500,000, where collisions reach 42%.',
    draw: (interactive) => <Checkpoints interactive={interactive} />,
    caption: 'The second Medium run, tested on the same 50 simulated flights at every checkpoint.',
  },
  uniform: {
    label: 'Of the training tokens, 89% have no field label, 6% are labelled as field names and 5% as values.',
    draw: () => <Tokens />,
    caption: '200 marks in the same proportions as the 155,046 training tokens.',
  },
}

interface Props {
  id: ProjectId
  /** The version on a project page: it skips the entrance, and adds a caption and hover. */
  full?: boolean
  transitionName?: string
}

/** The main piece of evidence for a project. Its entrance plays once, when first in view. */
export default function Evidence({ id, full = false, transitionName }: Props) {
  const ref = useRef<HTMLDivElement>(null)
  const [seen, setSeen] = useState(full)
  const { label, draw, caption } = figures[id]

  useEffect(() => {
    if (seen || !ref.current) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setSeen(true)
      },
      { threshold: 0.4 },
    )
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [seen])

  const picture = (
    <div
      ref={ref}
      className={seen ? 'evidence seen' : 'evidence'}
      style={{ viewTransitionName: transitionName }}
      {...(full ? { role: 'img', 'aria-label': label } : { 'aria-hidden': true })}
    >
      {draw(full)}
    </div>
  )
  if (!full) return picture
  return (
    <figure className="main-figure">
      {picture}
      <figcaption>{caption}</figcaption>
      {id === 'drone-navigation' && <CheckpointTable />}
    </figure>
  )
}
