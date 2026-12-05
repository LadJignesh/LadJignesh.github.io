import { ArrowRight, ArrowUpRight } from 'lucide-react'

export default function Contact() {
  return (
    <section className="section contact-section" id="contact" aria-labelledby="contact-title">
      <div className="shell contact-layout">
        <div>
          <h2 id="contact-title">Let&apos;s talk about the work.</h2>
          <p>
            I&apos;m open to AI consulting, forward-deployed engineering roles, and focused
            collaborations. Tell me what you&apos;re working on and where you could use a hand.
          </p>
          <a className="button" href="mailto:jl2712429@gmail.com?subject=Project%20enquiry%20for%20Jignesh">Email me <ArrowRight size={18} aria-hidden="true" /></a>
        </div>
        <ul className="contact-links">
          <li><a href="mailto:jl2712429@gmail.com">jl2712429@gmail.com <ArrowUpRight size={17} aria-hidden="true" /></a></li>
          <li><a href="https://www.linkedin.com/in/jignesh-lad/">LinkedIn <ArrowUpRight size={17} aria-hidden="true" /></a></li>
          <li><a href="https://github.com/LadJignesh">GitHub <ArrowUpRight size={17} aria-hidden="true" /></a></li>
        </ul>
      </div>
    </section>
  )
}
