import { projects } from '../data/projects'
import type { ProjectId } from '../types'
import Evidence from './Evidence'

export default function Work({ travelling }: { travelling: ProjectId | null }) {
  return (
    <section id="work">
      <div className="section-head">
        <h2>Featured work</h2>
        <p>Three projects, from preparing data and training models to testing them inside an application.</p>
      </div>
      <ul className="features">
        {projects.map(({ id, title, story, summary }) => (
          <li key={id}>
            <a className="feature" href={`#${id}`} data-project={id}>
              <Evidence id={id} transitionName={travelling === id ? 'project-picture' : undefined} />
              <div>
                <h3>{title}</h3>
                <p className="story">{story}</p>
                <p className="summary">{summary}</p>
                <span className="more">Read the case study</span>
              </div>
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}
