export default function SectionTitle({ index, title, subtitle }) {
  return (
    <div className="mb-12">
      <p className="font-mono text-sm tracking-widest text-primary">
        {index} <span className="text-muted">·</span>{' '}
        <span className="uppercase text-muted">{subtitle}</span>
      </p>
      <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
        {title}
      </h2>
      <div className="mt-4 h-px w-24 bg-gradient-to-r from-primary to-secondary"></div>
    </div>
  )
}
