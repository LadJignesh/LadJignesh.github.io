'use client'

import { useEffect, useState } from 'react'
import { Pause, Play } from 'lucide-react'

export default function MotionExperience() {
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    const elements = document.querySelectorAll<HTMLElement>('.section-heading, .project-card, .ecosystem-card, .principle-card, .capability-card, .contact-panel')
    let observer: IntersectionObserver | undefined
    const update = () => {
      observer?.disconnect()
      elements.forEach(element => element.classList.remove('reveal-ready', 'revealed'))
      document.documentElement.dataset.motion = paused || media.matches ? 'off' : 'on'
      if (paused || media.matches) return
      observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed')
            observer?.unobserve(entry.target)
          }
        })
      }, { threshold: 0.08 })
      elements.forEach(element => {
        if (element.getBoundingClientRect().top > window.innerHeight) {
          element.classList.add('reveal-ready')
          observer?.observe(element)
        }
      })
    }
    update()
    media.addEventListener('change', update)
    return () => { observer?.disconnect(); media.removeEventListener('change', update); delete document.documentElement.dataset.motion }
  }, [paused])

  return <button type="button" className="motion-toggle" aria-pressed={paused} onClick={() => setPaused(!paused)}>{paused ? <Play size={14} /> : <Pause size={14} />}<span>{paused ? 'Resume motion' : 'Pause motion'}</span></button>
}
