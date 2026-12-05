import { ArrowDown, ArrowRight, ArrowUpRight, Files, LockKeyhole, Mic } from 'lucide-react'

const assistantFeatures = [
  { icon: Mic, title: 'Voice interface', description: 'Ask questions from the macOS desktop' },
  { icon: Files, title: 'Local context', description: 'Work with files and project context' },
  { icon: LockKeyhole, title: 'Permission boundaries', description: 'Control what the assistant can do' },
]

export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="shell hero-layout">
        <div className="hero-copy">
          <p className="hero-role">Senior full-stack engineer <span aria-hidden="true">/</span> Sligo, Ireland</p>
          <h1 id="hero-title">I build AI around how your team works.</h1>
          <p className="hero-lead">
            I&apos;m Jignesh Lad. I help small and mid-sized businesses build AI assistants,
            automate manual work, and connect the tools their teams already use.
          </p>
          <div className="hero-actions">
            <a className="button" href="#contact">Discuss a project <ArrowRight size={18} aria-hidden="true" /></a>
            <a className="text-link" href="#projects">See selected work <ArrowDown size={16} aria-hidden="true" /></a>
          </div>
        </div>

        <aside className="workflow" aria-labelledby="workflow-title">
          <div className="workflow-heading">
            <div>
              <p>Local AI assistant for macOS</p>
              <h2 id="workflow-title">J.A.R.V.I.S</h2>
            </div>
            <span className="workflow-status">In progress</span>
          </div>
          <ul className="workflow-steps">
            {assistantFeatures.map(({ icon: Icon, title, description }) => (
              <li key={title}>
                <span className="workflow-icon"><Icon size={20} aria-hidden="true" /></span>
                <div><strong>{title}</strong><p>{description}</p></div>
              </li>
            ))}
          </ul>
          <a className="workflow-link" href="#jarvis">Inside the J.A.R.V.I.S build <ArrowUpRight size={16} aria-hidden="true" /></a>
        </aside>
      </div>
    </section>
  )
}
