import { about } from '../data/site'

export default function About() {
  return (
    <section id="about" className="split">
      <h2>About me</h2>
      <div className="prose">
        {about.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
    </section>
  )
}
