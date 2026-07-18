import { FaGithub, FaLinkedin } from 'react-icons/fa'
import { FiArrowDown } from 'react-icons/fi'
import useTypewriter from '../hooks/useTypewriter.js'

const roles = [
  'Desarrollo Backend',
  'Bases de Datos',
  'Full Stack en crecimiento',
  'Soluciones que sirven a las personas',
]

export default function Hero() {
  const typed = useTypewriter(roles)

  return (
    <section
      id="inicio"
      className="relative mx-auto flex min-h-screen max-w-6xl flex-col justify-center px-4 pt-28 pb-16 sm:px-6"
    >
      <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_1fr]">
        {/* Columna de texto */}
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-4 py-1.5 text-xs font-medium text-accent">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60"></span>
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent"></span>
            </span>
            Disponible para nuevos retos
          </span>

          <h1 className="mt-6 font-display text-5xl font-bold leading-tight tracking-tight text-white sm:text-6xl lg:text-7xl">
            Fabricio
            <br />
            <span className="text-gradient">Riascos</span>
          </h1>

          <p className="mt-4 font-display text-xl font-medium text-slate-200 sm:text-2xl">
            Ingeniero en Sistemas Computacionales
          </p>

          <p className="mt-3 h-7 font-mono text-sm text-primary sm:text-base" aria-live="polite">
            <span className="text-muted">&gt;</span> {typed}
            <span className="cursor-blink ml-1" aria-hidden="true"></span>
          </p>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            Transformo necesidades difusas en soluciones tecnológicas funcionales, tangibles y
            medibles.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="https://www.linkedin.com/in/fabricio-riascos-355756223"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-primary to-secondary px-6 py-3 text-sm font-semibold text-bg transition-all duration-300 hover:shadow-[0_0_32px_rgba(34,211,238,0.4)]"
            >
              <FaLinkedin size={18} />
              LinkedIn
            </a>
            <a
              href="https://github.com/Fabricio-Riascos"
              target="_blank"
              rel="noreferrer"
              className="glass inline-flex items-center gap-2.5 rounded-full px-6 py-3 text-sm font-semibold text-white transition-all duration-300 hover:border-primary/50 hover:shadow-[0_0_24px_rgba(139,92,246,0.25)]"
            >
              <FaGithub size={18} />
              GitHub
            </a>
          </div>
        </div>

        {/* Tarjeta terminal flotante */}
        <div className="hidden animate-float-slow lg:block" aria-hidden="true">
          <div className="glass card-glow rounded-2xl shadow-[0_24px_60px_rgba(2,8,20,0.6)]">
            <div className="flex items-center gap-2 border-b border-white/10 px-5 py-3.5">
              <span className="h-3 w-3 rounded-full bg-rose-500/80"></span>
              <span className="h-3 w-3 rounded-full bg-amber-400/80"></span>
              <span className="h-3 w-3 rounded-full bg-emerald-400/80"></span>
              <span className="ml-3 font-mono text-xs text-muted">fabricio@dev — perfil.json</span>
            </div>
            <pre className="overflow-x-auto p-6 font-mono text-[13px] leading-relaxed">
              <code>
                <span className="text-muted">$ cat perfil.json</span>
                {'\n'}
                <span className="text-slate-400">{'{'}</span>
                {'\n  '}
                <span className="text-primary">"nombre"</span>
                <span className="text-slate-400">: </span>
                <span className="text-accent">"Fabricio Riascos"</span>
                <span className="text-slate-400">,</span>
                {'\n  '}
                <span className="text-primary">"rol"</span>
                <span className="text-slate-400">: </span>
                <span className="text-accent">"Ing. en Sistemas Computacionales"</span>
                <span className="text-slate-400">,</span>
                {'\n  '}
                <span className="text-primary">"foco"</span>
                <span className="text-slate-400">: [</span>
                <span className="text-accent">"fullstack"</span>
                <span className="text-slate-400">, </span>
                <span className="text-accent">"databases"</span>
                <span className="text-slate-400">],</span>
                {'\n  '}
                <span className="text-primary">"stack"</span>
                <span className="text-slate-400">: [</span>
                {'\n    '}
                <span className="text-accent">"C#"</span>
                <span className="text-slate-400">, </span>
                <span className="text-accent">"ASP.NET"</span>
                <span className="text-slate-400">, </span>
                <span className="text-accent">"Angular"</span>
                <span className="text-slate-400">, </span>
                {'\n    '}
                <span className="text-accent">"NestJS"</span>
                <span className="text-slate-400">, </span>
                <span className="text-accent">"MySQL"</span>
                <span className="text-slate-400">, </span>
                <span className="text-accent">"Oracle"</span>
                <span className="text-slate-400">, </span>
                <span className="text-accent">"SQL Server"</span>
                <span className="text-slate-400">],</span>
                {'\n  '}
                <span className="text-primary">"devops"</span>
                <span className="text-slate-400">: [</span>
                {'\n    '}
                <span className="text-accent">"Docker (contenedores y docker-compose)"</span>
                <span className="text-slate-400">, </span>
                {'\n    '}
                <span className="text-accent">"CI/CD (pipelines automatizados)"</span>
                <span className="text-slate-400">, </span>
                {'\n    '}
                <span className="text-accent">"Entornos Linux / Windows Server"</span>
                <span className="text-slate-400">],</span>
                {'\n  '}
                <span className="text-primary">"crecimiento_continuo"</span>
                <span className="text-slate-400">: </span>
                <span className="text-secondary">true</span>
                {'\n'}
                <span className="text-slate-400">{'}'}</span>
              </code>
            </pre>
          </div>
        </div>
      </div>

      {/* Indicador de scroll */}
      <a
        href="#sobre-mi"
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 text-muted transition-colors hover:text-primary sm:block"
        aria-label="Ir a la sección Sobre mí"
      >
        <FiArrowDown size={22} className="animate-bounce" />
      </a>
    </section>
  )
}
