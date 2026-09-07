'use client'

import { motion } from 'framer-motion'
import { ArrowUpRight, Github, Linkedin, Mail, MapPin } from 'lucide-react'

const channels = [
  { icon: Mail, label: 'Email', value: 'jl2712429@gmail.com', href: 'mailto:jl2712429@gmail.com' },
  { icon: Linkedin, label: 'LinkedIn', value: '/in/jignesh-lad', href: 'https://www.linkedin.com/in/jignesh-lad/' },
  { icon: Github, label: 'GitHub', value: '@LadJignesh', href: 'https://github.com/LadJignesh' },
]

export default function Contact() {
  return (
    <section className="section contact-section" id="contact">
      <div className="shell">
        <motion.div
          className="contact-panel"
          initial={false}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6 }}
        >
          <div className="contact-copy">
            <span className="kicker kicker-light">Start a conversation</span>
            <h2>What are you working on?</h2>
            <p>
              Building a product, untangling a workflow, or growing your engineering team?
              Tell me what you have in mind. I&apos;m open to product roles, consulting, and collaborations.
            </p>
            <a className="button button-white" href="mailto:jl2712429@gmail.com?subject=Project%20enquiry%20for%20Jignesh">
              Email Jignesh <ArrowUpRight size={17} />
            </a>
          </div>

          <div className="contact-details">
            <div className="location-row"><MapPin size={18} /><span>Ireland · Working worldwide</span><i /></div>
            {channels.map(({ icon: Icon, label, value, href }) => (
              <a key={label} href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer">
                <span className="channel-icon"><Icon size={18} /></span>
                <span><small>{label}</small><strong>{value}</strong></span>
                <ArrowUpRight size={17} />
              </a>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
