import { profile } from '../data/resume'
import { SectionHeader } from './About'

export default function Contact() {
  return (
    <section id="contact" className="section contact">
      <div className="container">
        <SectionHeader eyebrow="Contact" title="Let's connect" />
        <div className="contact__card">
          <p className="contact__intro">
            Seeking a Frontend Developer role to build high-performance, scalable web applications
            while contributing to a collaborative, Agile-driven engineering culture.
          </p>
          <div className="contact__meta">
            <span>📍 {profile.location}</span>
            <span>🗣 {profile.languages.join(' · ')}</span>
          </div>
          <div className="contact__links">
            <a href={`mailto:${profile.email}`} className="contact__link">
              <span className="contact__icon">✉</span>
              <div>
                <small>Email</small>
                <strong>{profile.email}</strong>
              </div>
            </a>
            <a href={`tel:${profile.phone.replace(/\s/g, '')}`} className="contact__link">
              <span className="contact__icon">📞</span>
              <div>
                <small>Phone</small>
                <strong>{profile.phone}</strong>
              </div>
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="contact__link"
            >
              <span className="contact__icon">in</span>
              <div>
                <small>LinkedIn</small>
                <strong>sarika-chavan</strong>
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
