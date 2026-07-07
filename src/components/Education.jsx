import { education } from '../data/resume'
import { SectionHeader } from './About'

export default function Education() {
  return (
    <section id="education" className="section education">
      <div className="container">
        <SectionHeader eyebrow="Education" title="Academic background" />
        <div className="education__grid">
          {education.map((item) => (
            <article key={item.institution} className="education__card">
              <div className="education__score">{item.score}</div>
              <h3>{item.degree}</h3>
              <p className="education__institution">{item.institution}</p>
              <time>{item.period}</time>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
