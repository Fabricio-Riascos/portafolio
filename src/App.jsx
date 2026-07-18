import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Projects from './components/Projects.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'
import ParticleField from './components/ParticleField.jsx'

export default function App() {
  return (
    <div className="relative min-h-screen overflow-x-hidden">
      {/* Fondo: auroras + rejilla + partículas */}
      <div className="pointer-events-none fixed inset-0 -z-20 overflow-hidden" aria-hidden="true">
        <div className="aurora aurora-1"></div>
        <div className="aurora aurora-2"></div>
        <div className="aurora aurora-3"></div>
      </div>
      <div className="grid-overlay pointer-events-none fixed inset-0 -z-10" aria-hidden="true"></div>
      <ParticleField />

      <Header />
      <main>
        <Hero />
        <About />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
