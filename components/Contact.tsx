import { ArrowRight, ArrowUpRight } from 'lucide-react'

export default function Contact() {
  return (
    <section className="section contact-section" id="contact" aria-labelledby="contact-title">
      <div className="shell contact-layout">
        <div>
          <h2 id="contact-title">Discuss a project</h2>
          <p>
            I&apos;m open to AI implementation, workflow automation, and software consulting projects.
            Tell me what your team does today, which tools you use, and what you want to improve.
          </p>
          <a className="button" href="mailto:jl2712429@gmail.com?subject=Project%20enquiry%20for%20Jignesh">Email me <ArrowRight size={16} strokeWidth={1.5} aria-hidden="true" /></a>
        </div>
        <ul className="contact-links">
          <li><a href="mailto:jl2712429@gmail.com">jl2712429@gmail.com <ArrowUpRight size={16} strokeWidth={1.5} aria-hidden="true" /></a></li>
          <li><a href="https://www.linkedin.com/in/jignesh-lad/">LinkedIn <ArrowUpRight size={16} strokeWidth={1.5} aria-hidden="true" /></a></li>
          <li><a href="https://github.com/LadJignesh">GitHub <ArrowUpRight size={16} strokeWidth={1.5} aria-hidden="true" /></a></li>
        </ul>
      </div>
    </section>
  )
}
