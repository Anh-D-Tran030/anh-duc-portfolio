import type { CSSProperties } from 'react'
import { projects } from '../data/projects'
import type { Project } from '../types'
import FlowDiagram from './FlowDiagram'
import Showcase from './Showcase'

export default function ProjectPage({ project }: { project: Project }) {
  const next = projects[(projects.indexOf(project) + 1) % projects.length]
  const { metrics, link, demo } = project

  return (
    <article className="project">
      <a className="back" href="#work">
        Back to all work
      </a>
      <div className="project-top">
        <div>
          <h1 id="project-title" tabIndex={-1}>
            {project.title}
          </h1>
          <p className="lead">{project.summary}.</p>
        </div>
        <Showcase id={project.id} settled transitionName="project-picture" />
      </div>

      <div className="project-body">
        <div className="prose">
          <h2>About the project</h2>
          <p>{project.overview}</p>
          <h2>My work and results</h2>
          <ul>
            {project.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </div>
        <aside>
          <div>
            <h2>Context</h2>
            <p>{project.context}</p>
          </div>
          {metrics && (
            <div className="metrics">
              <h2>{metrics.title}</h2>
              {metrics.items.map(({ label, value, highlight }) => (
                <div key={label} className={highlight ? 'metric highlight' : 'metric'}>
                  <span>{label}</span>
                  <b>{value}%</b>
                  <i style={{ '--w': `${value}%` } as CSSProperties} />
                </div>
              ))}
              <small>{metrics.note}</small>
            </div>
          )}
          <div>
            <h2>Built with</h2>
            <p>{project.stack.join(', ')}</p>
          </div>
          {link && <a href={link.href}>{link.label}</a>}
        </aside>
      </div>

      {demo && (
        <figure className="demo">
          <h2>Demo</h2>
          <video src={demo.src} poster={demo.poster} controls playsInline preload="none" />
          <figcaption>{demo.caption}</figcaption>
        </figure>
      )}

      <FlowDiagram flow={project.flow} />

      <a className="next" href={`#${next.id}`}>
        <span>Next project</span>
        {next.title}
      </a>
    </article>
  )
}
