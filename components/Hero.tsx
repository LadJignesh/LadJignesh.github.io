import Image from 'next/image'
import { ArrowDown, ArrowUpRight, MapPin } from 'lucide-react'

export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="shell hero-layout">
        <div className="hero-copy" data-enter>
          <p className="eyebrow">Jignesh Lad · Senior full-stack engineer</p>
          <h1 id="hero-title">Technology &amp; <em>AI consulting</em></h1>
          <p className="hero-lead">
            I help small and mid-sized businesses decide where AI makes sense, automate repetitive work
            and build software that fits the way their teams work.
          </p>
          <div className="hero-actions">
            <a className="button" href="#contact">Discuss a project <ArrowUpRight size={18} aria-hidden="true" /></a>
            <a className="text-link" href="#capabilities">Explore services <ArrowDown size={17} aria-hidden="true" /></a>
          </div>
        </div>
        <div className="portrait" data-enter>
          <Image src="/jignesh-lad.webp" alt="Jignesh Lad" width={1254} height={1254} preload />
          <span><MapPin size={16} aria-hidden="true" /> Sligo, Ireland</span>
          <svg aria-hidden="true" viewBox="0 0 360 160" fill="none" stroke="currentColor" strokeWidth=".8">
            {Array.from({ length: 20 }, (_, i) => (
              <path key={i} d={`M0 ${170 + i * 4} C130 ${10 + i * 6} 222 ${220 - i * 7} 370 ${2 + i * 6}`} />
            ))}
          </svg>
        </div>
      </div>
    </section>
  )
}
