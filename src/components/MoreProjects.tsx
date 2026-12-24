import { sideProjects } from '../data/projects'

export default function MoreProjects() {
  return (
    <section id="more">
      <div className="section-head">
        <h2>More projects</h2>
      </div>
      <ul className="more-list">
        {sideProjects.map(({ id, title, summary, status, stack, link }) => (
          <li key={id} id={id}>
            <h3>{title}</h3>
            <div>
              <p>{summary}</p>
              <p className="quiet">{status}</p>
              <p className="quiet">{stack}</p>
              <a href={link.href} aria-label={`${title}: ${link.label}`}>
                {link.label}
              </a>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
