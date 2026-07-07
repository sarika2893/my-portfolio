import { accomplishments } from '../data/resume'
import { SectionHeader } from './About'

export default function Accomplishments() {
  return (
    <section id="accomplishments" className="section accomplishments">
      <div className="container">
        <SectionHeader eyebrow="Accomplishments" title="Recognition & achievements" />
        <div className="accomplishments__grid">
          {accomplishments.map((item) => (
            <article key={item.title} className="accomplishments__card">
              <span className="accomplishments__badge">🏆</span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
