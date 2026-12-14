import { ArrowDown, ArrowRight, ArrowUpRight, Search } from 'lucide-react'
import { remlinks } from '@/lib/data'

const iconProps = { size: 16, strokeWidth: 1.5, 'aria-hidden': true } as const

export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="shell hero-layout">
        <div className="hero-copy">
          <p className="hero-role">Senior full-stack engineer <span aria-hidden="true">/</span> Sligo, Ireland</p>
          <h1 id="hero-title">AI assistants and workflow automation for SMEs</h1>
          <p className="hero-lead">
            I&apos;m Jignesh Lad. I help small and mid-sized businesses automate manual work
            and connect AI assistants to the tools their teams already use.
          </p>
          <div className="hero-actions">
            <a className="button" href="#contact">Discuss a project <ArrowRight {...iconProps} /></a>
            <a className="text-link" href="#projects">See selected work <ArrowDown {...iconProps} /></a>
          </div>
        </div>

        <aside className="project-preview" aria-labelledby="preview-title">
          <div className="preview-heading">
            <h2 id="preview-title">{remlinks.name}</h2>
            <p>Find the link you remember</p>
          </div>
          <div className="preview-window">
            <p className="preview-toolbar">Example search</p>
            <div className="preview-content">
              <p className="preview-query"><Search {...iconProps} /> Compress a PDF</p>
              <div className="preview-result">
                <p><strong>PDF24 Tools</strong> <span>tools.pdf24.org</span></p>
                <p>Compress PDFs for email, merge or split pages, and make scans searchable.</p>
              </div>
            </div>
          </div>
          <a className="text-link" href={`#${remlinks.id}`}>Inside the {remlinks.name} build <ArrowUpRight {...iconProps} /></a>
        </aside>
      </div>
    </section>
  )
}
