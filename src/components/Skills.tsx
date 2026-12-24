import { skillGroups } from '../data/skills'

export default function Skills() {
  return (
    <section id="tools">
      <div className="section-head">
        <h2>Skills and tools</h2>
      </div>
      <dl className="tools">
        {skillGroups.map(({ title, skills }) => (
          <div key={title}>
            <dt>{title}</dt>
            <dd>{skills.join(', ')}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
