import { resumes } from '../data/resumes'
import { site } from '../data/site'
import { contactCrop } from '../light/crops'
import LitCanvas from '../light/LitCanvas'

export default function Contact() {
  return (
    <section id="contact">
      <div className="contact-box">
        <LitCanvas view={contactCrop} width={1180} height={420} />
        <div className="contact-card">
          <h2>Contact</h2>
          <p className="availability">{site.availability}</p>
          <div className="contact-links">
            <a className="btn big" href={`mailto:${site.email}`}>
              Email me
            </a>
            {resumes.map(({ label, href }) => (
              <a key={href} className="btn big ghost" href={href} download>
                {label}
              </a>
            ))}
            <a href={site.linkedin}>LinkedIn</a>
            <a href={site.github}>GitHub</a>
          </div>
          <p className="address">{site.email}</p>
        </div>
      </div>
    </section>
  )
}
