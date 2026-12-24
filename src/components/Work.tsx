import { projects } from '../data/projects'
import type { ProjectId } from '../types'
import Showcase from './Showcase'

export default function Work({ travelling }: { travelling: ProjectId | null }) {
  return (
    <section id="work">
      <div className="section-head">
        <h2>Selected work</h2>
        <p>Open a project to see how it works, what I contributed and how it was evaluated.</p>
      </div>
      <ul className="cards">
        {projects.map(({ id, title, summary, context }) => (
          <li key={id}>
            <a className="card" href={`#${id}`} data-project={id}>
              <Showcase id={id} banner transitionName={travelling === id ? 'project-picture' : undefined} />
              <h3>{title}</h3>
              <span className="summary">{summary}</span>
              <small>{context}</small>
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}
