import { projects } from '../data/resume'
import { SectionHeader } from './About'

export default function Projects() {
  return (
    <section id="projects" className="section projects">
      <div className="container">
        <SectionHeader eyebrow="Projects" title="Selected work & impact" />
        <div className="projects__grid">
          {projects.map((project) => (
            <article key={project.name} className="project-card">
              <div className="project-card__header">
                <div>
                  {project.type && <span className="project-card__type">{project.type}</span>}
                  <h3>{project.name}</h3>
                </div>
                <time>{project.period}</time>
              </div>
              <div className="project-card__tech">
                {project.tech.map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </div>
              <ul>
                {project.highlights.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
