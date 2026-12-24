import { skillAreas, tools } from '../data/skills'

export default function Skills() {
  return (
    <section id="tools">
      <div className="section-head">
        <h2>Skills</h2>
      </div>
      <table className="skills">
        <thead>
          <tr>
            <th scope="col">Area</th>
            <th scope="col">What I’ve worked on</th>
            <th scope="col">Where</th>
          </tr>
        </thead>
        <tbody>
          {skillAreas.map(({ area, work, shown }) => (
            <tr key={area}>
              <th scope="row">{area}</th>
              <td>{work}</td>
              <td>
                {shown.map(({ label, href }) => (
                  <a key={href} href={href}>
                    {label}
                  </a>
                ))}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="toolbox">Tools I’ve used in these projects: {tools}.</p>
    </section>
  )
}
