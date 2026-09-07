'use client'

import { motion } from 'framer-motion'
import { ArrowUpRight, CheckCircle2, Workflow, Bot, Layers3, Smartphone, Wrench } from 'lucide-react'
import { projects, type Project } from '@/lib/data'

const statusClass: Record<Project['status'], string> = {
  Live: 'status-live',
  Beta: 'status-beta',
  'In Progress': 'status-progress',
}

const enter = {
  initial: false,
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.55 },
}

function Status({ value }: { value: Project['status'] }) {
  return <span className={`project-status ${statusClass[value]}`}><i />{value}</span>
}

function FeaturedProject({ project, index }: { project: Project; index: number }) {
  const Icon = { Automation: Workflow, AI: Bot, Platform: Layers3, Mobile: Smartphone, Tool: Wrench }[project.category]
  const content = (
    <>
      <div className="project-topline">
        <span className="project-index">0{index + 1}</span>
        <Status value={project.status} />
      </div>
      <div className="project-icon" aria-hidden="true"><Icon size={25} /></div>
      {index === 0 && <div className="project-blueprint" aria-hidden="true"><span>Enquiry</span><i /><span>Intelligence</span><i /><span>Action</span><div className="blueprint-bars"><b /><b /><b /><b /><b /><b /><b /></div></div>}
      <span className="kicker">{project.category}</span>
      <h3>{project.name}</h3>
      <p className="project-tagline">{project.tagline}</p>
      <p className="project-description">{project.description}</p>
      <div className="project-proof"><CheckCircle2 size={17} /><span>{project.proof}</span></div>
      <div className="tech-list">
        {project.tech.map((item) => <span key={item}>{item}</span>)}
      </div>
      <div className="project-card-footer">
        <span>{project.href ? 'Visit product' : 'Product case study'}</span>
        <ArrowUpRight size={18} />
      </div>
    </>
  )

  return (
    <motion.article {...enter} transition={{ duration: 0.55, delay: index * 0.08 }} className={`project-card ${index === 0 ? 'project-card-lead' : ''}`}>
      {project.href ? <a href={project.href} target="_blank" rel="noreferrer" aria-label={`Visit ${project.name}`}>{content}</a> : content}
    </motion.article>
  )
}

function EcosystemProject({ project, index }: { project: Project; index: number }) {
  const Icon = { Automation: Workflow, AI: Bot, Platform: Layers3, Mobile: Smartphone, Tool: Wrench }[project.category]
  const content = (
    <>
      <div className="ecosystem-card-top">
        <span className="ecosystem-icon" aria-hidden="true"><Icon size={20} /></span>
        <Status value={project.status} />
      </div>
      <span className="kicker">{project.category}</span>
      <h3>{project.name}</h3>
      <p>{project.tagline}</p>
      <div className="tech-list compact">
        {project.tech.slice(0, 4).map((item) => <span key={item}>{item}</span>)}
      </div>
    </>
  )

  return (
    <motion.article {...enter} transition={{ duration: 0.45, delay: index * 0.06 }} className="ecosystem-card">
      {project.href ? <a href={project.href} target="_blank" rel="noreferrer" aria-label={`Visit ${project.name}`}>{content}</a> : content}
    </motion.article>
  )
}

export default function Projects() {
  const featured = projects.filter((project) => project.featured)
  const ecosystem = projects.filter((project) => !project.featured)

  return (
    <section className="section projects-section" id="projects">
      <div className="shell">
        <motion.div {...enter} className="section-heading split-heading">
          <div>
            <span className="kicker">Selected work</span>
            <h2>Real problems.<br />Working products.</h2>
          </div>
          <p>
            From the FlowOps business platform to a private AI assistant: a look at what I build,
            how it works, and the problems behind it.
          </p>
        </motion.div>

        <div className="featured-grid">
          {featured.map((project, index) => <FeaturedProject key={project.id} project={project} index={index} />)}
        </div>

        <motion.div {...enter} className="ecosystem-heading">
          <div>
            <span className="kicker">Wider ecosystem</span>
            <h3>More from the workbench.</h3>
          </div>
          <span>{ecosystem.length.toString().padStart(2, '0')} active product tracks</span>
        </motion.div>

        <div className="ecosystem-grid">
          {ecosystem.map((project, index) => <EcosystemProject key={project.id} project={project} index={index} />)}
        </div>
      </div>
    </section>
  )
}
