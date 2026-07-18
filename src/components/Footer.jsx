export default function Footer() {
  return (
    <footer className="relative border-t border-white/10 py-10">
      <div
        className="absolute inset-x-0 top-0 mx-auto h-px w-2/3 bg-gradient-to-r from-transparent via-primary/50 to-transparent"
        aria-hidden="true"
      ></div>
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-2 px-4 sm:px-6">
        <p className="font-display text-sm font-semibold text-white">
          <span className="text-gradient">FR</span>
          <span className="text-primary">.</span>
        </p>
        <p className="text-sm text-muted">© {new Date().getFullYear()} Fabricio Riascos</p>
        <p className="font-mono text-xs text-muted/70">Construido con React + Tailwind CSS</p>
      </div>
    </footer>
  )
}
