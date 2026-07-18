import { FiDatabase, FiUsers, FiTrendingUp } from 'react-icons/fi'
import Reveal from './Reveal.jsx'
import SectionTitle from './SectionTitle.jsx'

const pillars = [
  {
    icon: FiDatabase,
    title: 'Backend & Datos',
    text: 'Especializado en servicios backend y diseño de bases de datos sólidas y escalables.',
  },
  {
    icon: FiUsers,
    title: 'Trabajo en equipo',
    text: 'Creo firmemente en construir en equipo: comunicar, coordinar y sumar.',
  },
  {
    icon: FiTrendingUp,
    title: 'Aprendizaje continuo',
    text: 'En constante crecimiento, capaz de adaptarme a nuevos stacks y retos.',
  },
]

const stack = {
  Backend: ['C#', 'NestJS', 'Blazor'],
  Frontend: ['Angular', 'Blazor WASM'],
  'Bases de datos': ['SQL Server', 'MySQL','Oracle'],
}

export default function About() {
  return (
    <section id="sobre-mi" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-24 sm:px-6">
      <Reveal>
        <SectionTitle index="01" subtitle="quién soy" title="Sobre mí" />
      </Reveal>

      <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr]">
        <Reveal>
          <div className="space-y-5 text-base leading-relaxed text-slate-300 sm:text-lg">
            <p>
              Soy <span className="font-semibold text-white">Ingeniero en Sistemas Computacionales</span>{' '}
              enfocado en desarrollo backend y bases de datos, con experiencia en frontend UX/UI
              y un crecimiento continuo en distintas tecnologías.
            </p>
            <p>
              Disfruto tomar una necesidad problematica y transformarla en una solución tecnológica{' '}
              <span className="text-gradient font-semibold">funcional, tangible y medible</span>.
              Me considero un profesional en constante aprendizaje, con una visión clara: la
              tecnología solo tiene sentido cuando sirve a las personas.
            </p>

            <div className="space-y-4 pt-4">
              {Object.entries(stack).map(([category, techs]) => (
                <div key={category} className="flex flex-wrap items-center gap-2">
                  <span className="w-32 font-mono text-xs uppercase tracking-wider text-muted">
                    {category}
                  </span>
                  {techs.map((tech) => (
                    <span
                      key={tech}
                      className="glass rounded-full px-3.5 py-1 font-mono text-xs text-primary transition-colors hover:border-primary/50"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        <div className="space-y-4">
          {pillars.map((pillar, i) => (
            <Reveal key={pillar.title} delay={i * 120}>
              <div className="glass card-glow group rounded-xl p-5 transition-all duration-300 hover:-translate-y-1">
                <div className="flex items-start gap-4">
                  <span className="rounded-lg bg-gradient-to-br from-primary/20 to-secondary/20 p-2.5 text-primary transition-colors group-hover:text-white">
                    <pillar.icon size={20} />
                  </span>
                  <div>
                    <h3 className="font-display font-semibold text-white">{pillar.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted">{pillar.text}</p>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
