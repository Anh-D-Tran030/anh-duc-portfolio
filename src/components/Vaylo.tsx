import { vaylo } from '../data/site'

export default function Vaylo() {
  return (
    <section id="vaylo">
      <div className="section-head">
        <h2>{vaylo.title}</h2>
        <p>{vaylo.intro}</p>
      </div>
      <div className="thirds">
        {vaylo.parts.map(({ title, items }) => (
          <div key={title}>
            <h3>{title}</h3>
            <ul>
              {items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
