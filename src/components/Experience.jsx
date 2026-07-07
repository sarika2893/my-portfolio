import { experience } from '../data/resume'
import { SectionHeader } from './About'

export default function Experience() {
  return (
    <section id="experience" className="section experience">
      <div className="container">
        <SectionHeader eyebrow="Experience" title="Professional journey" />
        <div className="timeline">
          {experience.map((job, index) => (
            <article key={job.company} className="timeline__item">
              <div className="timeline__marker" aria-hidden="true">
                <span>{index + 1}</span>
              </div>
              <div className="timeline__card">
                <div className="timeline__header">
                  <div>
                    <h3>{job.role}</h3>
                    <p className="timeline__company">{job.company}</p>
                  </div>
                  <time className="timeline__period">{job.period}</time>
                </div>
                <ul>
                  {job.highlights.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
