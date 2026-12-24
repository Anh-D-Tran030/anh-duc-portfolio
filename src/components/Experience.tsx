import { experiences } from '../data/experience'

export default function Experience() {
  return (
    <section id="experience">
      <div className="section-head">
        <h2>Experience and education</h2>
      </div>
      <ol className="log">
        {experiences.map(({ id, title, period, detail }) => (
          <li key={id}>
            <span>{period}</span>
            <div>
              <h3>{title}</h3>
              <p>{detail}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}
