import { profile } from '../data/resume'

export default function About() {
  return (
    <section id="about" className="section about">
      <div className="container">
        <SectionHeader eyebrow="About Me" title="Crafting digital experiences with precision" />
        <div className="about__grid">
          <div className="about__card">
            <p>{profile.summary}</p>
          </div>
          <div className="about__highlights">
            {profile.highlights.map((item) => (
              <div key={item.title} className="about__highlight">
                <span className="about__icon">{item.icon}</span>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function SectionHeader({ eyebrow, title }) {
  return (
    <div className="section-header">
      <p className="section-header__eyebrow">{eyebrow}</p>
      <h2 className="section-header__title">{title}</h2>
    </div>
  )
}

export { SectionHeader }
