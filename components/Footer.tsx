import { ArrowUpRight } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell footer-main">
        <div>
          <a className="brand" href="#top" aria-label="Back to top">
            <span className="brand-mark" aria-hidden="true">
              <svg viewBox="0 0 32 32"><path d="M7 17h6l2.3-7 3.2 12 2-5H25" /></svg>
            </span>
            <span>Jignesh Lad</span><i>.</i>
          </a>
          <p>Useful technology, thoughtfully built.</p>
          <span>Ireland · Working worldwide</span>
        </div>

        <nav aria-label="Footer navigation">
          <strong>Explore</strong>
          <a href="#projects">Selected work</a>
          <a href="#about">About</a>
          <a href="#capabilities">Capabilities</a>
        </nav>

        <nav aria-label="External links">
          <strong>Connect</strong>
          <a href="mailto:jl2712429@gmail.com">Email</a>
          <a href="https://www.linkedin.com/in/jignesh-lad/" target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={13} /></a>
          <a href="https://github.com/LadJignesh" target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={13} /></a>
        </nav>
      </div>

      <div className="shell footer-bottom">
        <span>© {new Date().getFullYear()} Jignesh Lad</span>
        <span>AI systems · Product engineering · Automation</span>
      </div>
    </footer>
  )
}
