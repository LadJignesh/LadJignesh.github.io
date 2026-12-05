import { ArrowUpRight, Plus } from 'lucide-react'
import { projects } from '@/lib/data'

const selected = [
  {
    id: 'jarvis',
    problem: 'A desktop assistant needs access to files and project context. Actions that change things need a clear permission boundary.',
    decision: 'I’m building a local-first macOS assistant with file Q&A, memory and voice. Webpage reading and automation run within explicit permissions.',
  },
  {
    id: 'hr-platform',
    problem: 'Recruitment, leave, payroll and records have different rules, but the teams using them need one place to work.',
    decision: 'I built the system around a multi-tenant Django backend with a Next.js interface, PostgreSQL and Celery for background jobs.',
  },
]

export default function Projects() {
  const archive = projects.filter((project) => !selected.some(({ id }) => id === project.id))

  return (
    <section className="section work-section" id="projects" aria-labelledby="work-title">
      <div className="shell">
        <div className="section-heading">
          <h2 id="work-title">Selected work</h2>
          <p>What each project needed and how I approached the build.</p>
        </div>

        <div className="case-list">
          {selected.map(({ id, problem, decision }) => {
            const project = projects.find((item) => item.id === id)
            if (!project) return null

            return (
              <article className="case-study" key={id} id={id} aria-labelledby={`${id}-title`}>
                <div className="case-title">
                  <p className="case-category">{project.category} <span aria-hidden="true">/</span> {project.status}</p>
                  <h3 id={`${id}-title`}>{project.name}</h3>
                  <p>{project.tagline}</p>
                  {project.href && <a className="text-link" href={project.href}>Visit {project.name} <ArrowUpRight size={16} aria-hidden="true" /></a>}
                </div>
                <dl className="case-notes">
                  <div><dt>The problem</dt><dd>{problem}</dd></div>
                  <div><dt>What I built</dt><dd>{decision}</dd></div>
                  <div className="case-stack"><dt>Stack</dt><dd>{project.tech.join(', ')}</dd></div>
                </dl>
              </article>
            )
          })}
        </div>

        <details className="project-archive">
          <summary>More projects <span className="archive-count">{archive.length}</span><Plus size={19} aria-hidden="true" /></summary>
          <ul>
            {archive.map((project) => (
              <li key={project.id}>
                <div>
                  <h3>{project.href ? <a href={project.href}>{project.name} <ArrowUpRight size={15} aria-hidden="true" /></a> : project.name}</h3>
                  <p>{project.description}</p>
                </div>
                <span className="case-category">{project.status}</span>
              </li>
            ))}
          </ul>
        </details>
      </div>
    </section>
  )
}
