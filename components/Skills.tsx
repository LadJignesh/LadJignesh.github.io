'use client'

import { motion } from 'framer-motion'
import { Bot, Boxes, Braces, Smartphone } from 'lucide-react'
import { skills } from '@/lib/data'

const icons = [Bot, Boxes, Braces, Smartphone]

const enter = {
  initial: false,
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.55 },
}

export default function Skills() {
  return (
    <section className="section capabilities-section" id="capabilities">
      <div className="shell">
        <motion.div {...enter} className="section-heading split-heading">
          <div>
            <span className="kicker">Capabilities</span>
            <h2>The toolkit behind the work.</h2>
          </div>
          <p>
            AI, automation, web, and mobile. I choose the tools around the problem,
            with an eye on what will be straightforward to run and maintain.
          </p>
        </motion.div>

        <div className="capability-grid">
          {skills.map((skill, index) => {
            const Icon = icons[index]
            return (
              <motion.article key={skill.category} {...enter} transition={{ duration: 0.5, delay: index * 0.07 }} className="capability-card">
                <div className="capability-topline">
                  <span className="capability-icon"><Icon size={21} /></span>
                  <span>0{index + 1}</span>
                </div>
                <h3>{skill.category}</h3>
                <p>{skill.summary}</p>
                <ul>
                  {skill.items.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
