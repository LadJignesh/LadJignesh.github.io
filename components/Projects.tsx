import { ArrowUpRight } from 'lucide-react'
import { projects } from '@/lib/data'

export default function Projects() {
  return (
    <section className="section work-section" id="projects" aria-labelledby="work-title">
      <div className="shell">
        <h2 className="section-heading" id="work-title">Selected work</h2>

        <div className="case-list">
          {projects.map(({ id, name, tagline, caseStudy, href }) => (
            <article className="case-study" key={id} id={id} aria-labelledby={`${id}-title`}>
              <div className="case-title">
                <h3 id={`${id}-title`}>{name}</h3>
                <p>{tagline}</p>
                {href && <a className="text-link" href={href}>Open {name} <ArrowUpRight size={16} strokeWidth={1.5} aria-hidden="true" /></a>}
              </div>
              {caseStudy && (
                <dl className="case-notes">
                  <div><dt>The problem</dt><dd>{caseStudy.problem}</dd></div>
                  <div><dt>What I built</dt><dd>{caseStudy.implementation}</dd></div>
                  <div className="case-stack"><dt>Stack</dt><dd>{caseStudy.tech.join(', ')}</dd></div>
                </dl>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
