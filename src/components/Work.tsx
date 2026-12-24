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
        {projects.map(({ id, title, summary, context }) => {
          const travels = travelling === id
          return (
            <li key={id}>
              <a className="card" href={`#${id}`} data-project={id}>
                <Showcase id={id} banner transitionName={travels ? 'project-picture' : undefined} />
                <h3 style={travels ? { viewTransitionName: 'project-title', width: 'fit-content' } : undefined}>
                  {title}
                </h3>
                <span className="summary">{summary}</span>
                <small>{context}</small>
              </a>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
