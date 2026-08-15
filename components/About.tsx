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
          <h2>Technical range with a product point of view.</h2>
          <p className="about-lead">
            I&apos;m a software engineer and AI product builder based in Ireland. I work across
            strategy, interface design, engineering, and automation to turn messy operational
            problems into products people can trust.
          </p>
          <p>
            FlowOps.ai is the flagship: a studio and operating platform for practical digital
            transformation. The wider portfolio is where I explore local AI, enterprise workflows,
            native mobile experiences, and reliable agent infrastructure.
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
