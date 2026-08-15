'use client'

import { motion } from 'framer-motion'
import { ArrowRight, ArrowUpRight, Bot, Braces, Smartphone, Workflow } from 'lucide-react'

const reveal = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0 },
}

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero-grid" aria-hidden="true" />
      <div className="hero-orb hero-orb-one" aria-hidden="true" />
      <div className="hero-orb hero-orb-two" aria-hidden="true" />

      <div className="shell hero-layout">
        <motion.div
          className="hero-copy"
          initial="hidden"
          animate="show"
          transition={{ staggerChildren: 0.09 }}
        >
          <motion.div className="eyebrow" variants={reveal}>
            <span className="status-dot" />
            Ireland-based AI product builder
          </motion.div>

          <motion.h1 variants={reveal}>
            Useful technology, <span>thoughtfully built.</span>
          </motion.h1>

          <motion.p className="hero-lead" variants={reveal}>
            I&apos;m Jignesh Lad. I turn operational friction into clear, reliable products—across
            AI systems, automation, web platforms, and native mobile apps.
          </motion.p>

          <motion.div className="hero-actions" variants={reveal}>
            <a className="button button-primary" href="#projects">
              Explore selected work <ArrowRight size={17} />
            </a>
            <a className="button button-ghost" href="#contact">
              Start a conversation <ArrowUpRight size={17} />
            </a>
          </motion.div>

          <motion.div className="hero-proof" variants={reveal}>
            <div><strong>08</strong><span>retained products</span></div>
            <div><strong>04</strong><span>delivery disciplines</span></div>
            <div><strong>01</strong><span>flagship studio</span></div>
          </motion.div>
        </motion.div>

        <motion.div
          className="hero-system"
          initial={{ opacity: 0, scale: 0.98, y: 18 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          aria-label="Jignesh Lad product ecosystem"
        >
          <div className="system-window">
            <div className="window-bar">
              <div className="window-dots"><span /><span /><span /></div>
              <span>jignesh / product-ecosystem</span>
              <span className="window-live"><i /> active</span>
            </div>

            <div className="system-canvas">
              <svg className="system-lines" viewBox="0 0 620 460" preserveAspectRatio="none" aria-hidden="true">
                <path d="M310 230 C230 220 206 122 130 112" />
                <path d="M310 230 C390 220 414 122 490 112" />
                <path d="M310 230 C230 240 206 338 130 348" />
                <path d="M310 230 C390 240 414 338 490 348" />
              </svg>

              <div className="system-core">
                <span>JL</span>
                <strong>Product systems</strong>
                <small>strategy → shipped</small>
              </div>

              <div className="system-node node-flowops"><Workflow size={17} /><span>FlowOps</span><small>business systems</small></div>
              <div className="system-node node-ai"><Bot size={17} /><span>AI products</span><small>useful + guarded</small></div>
              <div className="system-node node-web"><Braces size={17} /><span>Platforms</span><small>clear + scalable</small></div>
              <div className="system-node node-mobile"><Smartphone size={17} /><span>Mobile</span><small>native + focused</small></div>
            </div>

            <div className="window-status">
              <span><i /> Systems connected</span>
              <strong>Built around real workflows</strong>
            </div>
          </div>
        </motion.div>
      </div>

      <div className="signal-strip">
        <div className="shell signal-inner">
          <p><strong>One builder.</strong> From ambiguous problem to working product.</p>
          <div className="signal-list">
            <span>Strategy</span><i /><span>Design</span><i /><span>Engineering</span><i /><span>Automation</span>
          </div>
        </div>
      </div>
    </section>
  )
}
