import Navigation from '@/components/Navigation'
import Hero from '@/components/Hero'
import About from '@/components/About'
import Projects from '@/components/Projects'
import Skills from '@/components/Skills'
import Contact from '@/components/Contact'
import Footer from '@/components/Footer'
import MotionExperience from '@/components/MotionExperience'

export default function Home() {
  return (
    <main>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Navigation />
      <MotionExperience />
      <div id="main-content">
        <Hero />
        <Projects />
        <About />
        <Skills />
        <Contact />
      </div>
      <Footer />
    </main>
  )
}
