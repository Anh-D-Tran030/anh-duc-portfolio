import type { CSSProperties } from 'react'
import { projects } from '../data/projects'
import type { Project } from '../types'
import FlowDiagram from './FlowDiagram'
import Showcase from './Showcase'

export default function ProjectPage({ project }: { project: Project }) {
  const next = projects[(projects.indexOf(project) + 1) % projects.length]
  const { metrics, link } = project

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

      <FlowDiagram flow={project.flow} />

      <div className="project-body">
        <div className="prose">
          {project.sections.map(({ title, body }) => (
            <section key={title}>
              <h2>{title}</h2>
              <p>{body}</p>
            </section>
          ))}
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

      <a className="next" href={`#${next.id}`}>
        <span>Next project</span>
        {next.title}
      </a>
    </article>
  )
}
