import { useState } from 'react'
import { FiMenu, FiX } from 'react-icons/fi'

const links = [
  { href: '#sobre-mi', label: 'Sobre mí' },
  { href: '#proyectos', label: 'Proyectos' },
  { href: '#contacto', label: 'Contacto' },
]

export default function Header() {
  const [open, setOpen] = useState(false)

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="glass border-x-0 border-t-0">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
          <a href="#inicio" className="font-display text-lg font-bold tracking-tight text-white">
            <span className="text-gradient">FR</span>
            <span className="text-primary">.</span>
          </a>

          {/* Navegación escritorio */}
          <ul className="hidden items-center gap-8 text-sm font-medium sm:flex">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="relative text-muted transition-colors hover:text-white after:absolute after:-bottom-1.5 after:left-0 after:h-px after:w-0 after:bg-gradient-to-r after:from-primary after:to-secondary after:transition-all after:duration-300 hover:after:w-full"
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href="#contacto"
                className="rounded-full border border-primary/40 bg-primary/10 px-4 py-1.5 text-primary transition-all hover:border-primary hover:bg-primary/20 hover:shadow-[0_0_20px_rgba(34,211,238,0.25)]"
              >
                Hablemos
              </a>
            </li>
          </ul>

          {/* Botón menú móvil */}
          <button
            type="button"
            className="text-muted transition-colors hover:text-white sm:hidden"
            onClick={() => setOpen(!open)}
            aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={open}
          >
            {open ? <FiX size={22} /> : <FiMenu size={22} />}
          </button>
        </nav>

        {/* Navegación móvil */}
        {open && (
          <ul className="border-t border-white/10 px-4 py-3 text-sm font-medium sm:hidden">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="block py-2.5 text-muted transition-colors hover:text-white"
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>
    </header>
  )
}
