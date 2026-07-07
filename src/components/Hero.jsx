import { profile } from '../data/resume'

export default function Hero() {
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="hero" className="hero">
      <div className="hero__bg" aria-hidden="true" />
      <div className="container hero__content">
        <p className="hero__eyebrow">{profile.subtitle}</p>
        <h1 className="hero__title">{profile.name}</h1>
        <p className="hero__role">{profile.title}</p>
        <p className="hero__tagline">{profile.tagline}</p>
        <p className="hero__summary">{profile.summary}</p>
        <div className="hero__actions">
          <button className="btn btn--primary" onClick={() => scrollTo('projects')}>
            View Projects
          </button>
          <button className="btn btn--outline" onClick={() => scrollTo('contact')}>
            Get in Touch
          </button>
        </div>
        <div className="hero__stats">
          <div className="hero__stat">
            <strong>6+</strong>
            <span>Years Experience</span>
          </div>
          <div className="hero__stat">
            <strong>7</strong>
            <span>Major Projects</span>
          </div>
          <div className="hero__stat">
            <strong>40%</strong>
            <span>Performance Gain</span>
          </div>
        </div>
      </div>
    </section>
  )
}
