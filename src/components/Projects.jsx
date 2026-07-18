import { FaGithub, FaLock } from 'react-icons/fa'
import { FiExternalLink } from 'react-icons/fi'
import Reveal from './Reveal.jsx'
import SectionTitle from './SectionTitle.jsx'

const projects = [
  {
    number: '01',
    name: 'Sistema de Inventario Multi-Rol',
    badge: 'Proyecto individual',
    description:
      'Sistema de gestión de inventario con soporte para roles de usuario distintos, cada uno con permisos y vistas específicas.',
    tech: ['Blazor WASM', 'C#', 'SQL Server'],
    repo: 'https://github.com/Fabricio-Riascos/SistemaInventario',
  },
  {
    number: '02',
    name: 'E-commerce — Comida China',
    badge: 'Proyecto colaborativo · 2 devs',
    description:
      'Plataforma de compra en línea para un local de comida china, con carrito de compras, gestión de pedidos en tiempo real y panel administrativo.',
    role: 'Diseño de base de datos, servicios backend y panel de administrador en el frontend.',
    tech: ['Angular', 'NestJS', 'MySQL'],
    repo: null,
  },
]

export default function Projects() {
  return (
    <section id="proyectos" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-24 sm:px-6">
      <Reveal>
        <SectionTitle index="02" subtitle="lo que he construido" title="Proyectos" />
      </Reveal>

      <div className="grid gap-8 md:grid-cols-2">
        {projects.map((project, i) => (
          <Reveal key={project.name} delay={i * 140}>
            <article className="glass card-glow group relative flex h-full flex-col rounded-2xl p-7 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_20px_50px_rgba(2,8,20,0.55)]">
              <span
                className="pointer-events-none absolute right-6 top-5 font-display text-6xl font-bold text-white/[0.04] transition-colors duration-300 group-hover:text-white/[0.08]"
                aria-hidden="true"
              >
                {project.number}
              </span>

              <span className="self-start rounded-full border border-secondary/40 bg-secondary/10 px-3.5 py-1 text-xs font-medium text-violet-300">
                {project.badge}
              </span>

              <h3 className="mt-5 font-display text-xl font-bold text-white sm:text-2xl">
                {project.name}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                {project.description}
              </p>

              {project.role && (
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  <span className="font-semibold text-primary">Mi rol:</span> {project.role}
                </p>
              )}

              <ul className="mt-5 flex flex-wrap gap-2">
                {project.tech.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-xs text-primary"
                  >
                    {tech}
                  </li>
                ))}
              </ul>

              <div className="mt-auto pt-7">
                {project.repo ? (
                  <a
                    href={project.repo}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-primary transition-all hover:gap-3 hover:text-white"
                  >
                    <FaGithub size={17} />
                    Ver repositorio
                    <FiExternalLink size={15} />
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-2 text-sm font-medium text-muted">
                    <FaLock size={13} />
                    Repositorio privado · propiedad del equipo
                  </span>
                )}
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
