'use client'

import { motion } from 'framer-motion'
import NetworkScene from './NetworkScene'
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
            <span className="terminal-prompt">$</span> Ireland-based AI product builder
          </motion.div>

          <motion.h1 variants={reveal}>
            Useful technology.<br /><span>Human by design.</span>
          </motion.h1>

          <motion.p className="hero-lead" variants={reveal}>
            I&apos;m Jignesh Lad, a software engineer and AI product builder in Ireland.
            I build tools that simplify work—from AI assistants and business platforms to native mobile apps.
          </motion.p>

          <motion.div className="hero-actions" variants={reveal}>
            <a className="button button-primary" href="#projects">
              See what I&apos;m building <ArrowRight size={17} />
            </a>
            <a className="button button-ghost" href="#contact">
              Start a conversation <ArrowUpRight size={17} />
            </a>
          </motion.div>

          <motion.div className="hero-proof" variants={reveal}>
            <div><strong>08</strong><span>products & experiments</span></div>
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
            <div className="studio-caption"><span>~/jignesh/product-systems</span><span>STATUS: ONLINE</span></div>
            <div className="window-bar">
              <div className="window-dots"><span /><span /><span /></div>
              <span>jignesh / product-ecosystem</span>
              <span className="window-live"><i /> connected</span>
            </div>

            <div className="system-canvas system-canvas-3d">
              <NetworkScene />

              <div className="system-node node-flowops"><Workflow size={17} /><span>FlowOps</span><small>business systems</small></div>
              <div className="system-node node-ai"><Bot size={17} /><span>AI products</span><small>practical + private</small></div>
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
          <p><strong>Ideas → interfaces → impact.</strong> Built with intention, end to end.</p>
          <div className="signal-list">
            <span>Strategy</span><i /><span>Design</span><i /><span>Engineering</span><i /><span>Automation</span>
          </div>
        </div>
      </div>
    </section>
  )
}
