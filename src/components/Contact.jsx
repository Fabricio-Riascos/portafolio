import { FaGithub, FaLinkedin } from 'react-icons/fa'
import Reveal from './Reveal.jsx'

export default function Contact() {
  return (
    <section id="contacto" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-24 sm:px-6">
      <Reveal>
        <div className="glass card-glow relative overflow-hidden rounded-3xl px-6 py-16 text-center sm:px-12">
          {/* Resplandor decorativo */}
          <div
            className="pointer-events-none absolute left-1/2 top-0 h-64 w-[36rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-r from-primary/20 to-secondary/20 blur-3xl"
            aria-hidden="true"
          ></div>

          <p className="font-mono text-sm tracking-widest text-primary">
            03 <span className="text-muted">·</span>{' '}
            <span className="uppercase text-muted">conectemos</span>
          </p>

          <h2 className="mx-auto mt-4 max-w-2xl font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
            ¿Construimos algo <span className="text-gradient">juntos</span>?
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            Si tienes un proyecto en mente, una oportunidad o simplemente quieres conocerme,
            estaré encantado de conversar.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <a
              href="https://www.linkedin.com/in/fabricio-riascos-355756223"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-primary to-secondary px-8 py-3.5 text-sm font-semibold text-bg transition-all duration-300 hover:shadow-[0_0_36px_rgba(34,211,238,0.45)] sm:text-base"
            >
              <FaLinkedin size={20} />
              Conectar en LinkedIn
            </a>
            <a
              href="https://github.com/Fabricio-Riascos"
              target="_blank"
              rel="noreferrer"
              className="glass inline-flex items-center gap-3 rounded-full px-8 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:border-primary/50 hover:shadow-[0_0_28px_rgba(139,92,246,0.3)] sm:text-base"
            >
              <FaGithub size={20} />
              Ver mi GitHub
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
