import { profile } from '../data/resume'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <p>© {year} {profile.name}. All rights reserved.</p>
        <p>Built with React</p>
      </div>
    </footer>
  )
}
