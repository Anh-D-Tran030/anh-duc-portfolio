import type { CSSProperties } from 'react'
import { projects } from '../data/projects'
import type { Demo, Metrics, Project } from '../types'
import Evidence from './Evidence'
import FlowDiagram from './FlowDiagram'

function MetricBars({ title, items, note }: Metrics) {
  return (
    <div className="metrics">
      <h3>{title}</h3>
      {items.map(({ label, value, highlight, detail }) => (
        <div key={label} className={highlight ? 'metric highlight' : 'metric'}>
          <span>{label}</span>
          <b>
            {value.toFixed(value % 1 || items.some((item) => item.value % 1) ? 1 : 0)}%{detail && <small>{detail}</small>}
          </b>
          <i style={{ '--w': `${value}%` } as CSSProperties} />
        </div>
      ))}
      <small>{note}</small>
    </div>
  )
}

function DemoVideo({ src, poster, width, height, caption }: Demo) {
  return (
    <figure className="demo">
      <video src={src} poster={poster} width={width} height={height} controls muted playsInline preload="none" />
      <figcaption>{caption}</figcaption>
    </figure>
  )
}

export default function ProjectPage({ project, travelling }: { project: Project; travelling: boolean }) {
  const next = projects[(projects.indexOf(project) + 1) % projects.length]
  const { id, title, story, summary, facts, link, sections, standing } = project

  return (
    <article className="project">
      <a className="back" href="#work">
        Back to all work
      </a>
      <div className="project-top">
        <div>
          <h1 id="project-title" tabIndex={-1}>
            {title}
          </h1>
          <p className="story">{story}</p>
          <p className="lead">{summary}</p>
        </div>
        <Evidence id={id} full transitionName={travelling ? 'project-picture' : undefined} />
      </div>

      <dl className="facts">
        {facts.map(({ label, value }) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
        <div>
          <dt>Code</dt>
          <dd>
            <a href={link.href}>{link.label}</a>
          </dd>
        </div>
      </dl>

      {sections.map(({ title: heading, text, flow, metrics, demo }) => (
        <section key={heading} className="split">
          <h2>{heading}</h2>
          <div className="prose">
            {metrics && <MetricBars {...metrics} />}
            {text.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          {flow && <FlowDiagram flow={flow} />}
          {demo && <DemoVideo {...demo} />}
        </section>
      ))}

      <section className="standing">
        <h2>Where it stands</h2>
        <div className="thirds">
          {standing.map(({ title: heading, items }) => (
            <div key={heading}>
              <h3>{heading}</h3>
              <ul>
                {items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <a className="next" href={`#${next.id}`}>
        <span>Next project</span>
        {next.title}
      </a>
    </article>
  )
}
