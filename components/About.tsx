'use client'

import { motion } from 'framer-motion'
import { Gauge, Layers3, ShieldCheck, Sparkles } from 'lucide-react'

const principles = [
  {
    icon: Layers3,
    title: 'Start with the system',
    text: 'Understand the people, process, data, and constraints before choosing the stack.',
  },
  {
    icon: Gauge,
    title: 'Ship the useful core',
    text: 'Reduce the idea to its highest-value workflow, release it, and learn from real use.',
  },
  {
    icon: ShieldCheck,
    title: 'Keep people in control',
    text: 'Build clear permissions, privacy boundaries, and recovery into AI and automation work.',
  },
  {
    icon: Sparkles,
    title: 'Make complexity feel calm',
    text: 'Strong products explain themselves through hierarchy, feedback, and thoughtful defaults.',
  },
]

const enter = {
  initial: false,
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.55 },
}

export default function About() {
  return (
    <section className="section about-section" id="about">
      <div className="shell about-layout">
        <motion.div {...enter} className="about-copy">
          <span className="kicker">About the builder</span>
          <h2>I connect the product thinking with the engineering.</h2>
          <p className="about-lead">
            My work starts with understanding how people get things done. I map the problem,
            design the experience, and build the software—staying involved through the details
            that make a product useful every day.
          </p>
          <p>
            FlowOps.ai is my flagship project, bringing client delivery and business automation
            together. Alongside it, I explore private AI, enterprise workflows, native mobile apps,
            and the infrastructure that keeps them running.
          </p>
          <div className="availability"><i /><span>Open to product roles, consulting, and focused collaborations</span></div>
        </motion.div>

        <div className="principles-grid">
          {principles.map(({ icon: Icon, title, text }, index) => (
            <motion.article key={title} {...enter} transition={{ duration: 0.5, delay: index * 0.07 }} className="principle-card">
              <span className="principle-icon"><Icon size={21} /></span>
              <span className="principle-number">0{index + 1}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
