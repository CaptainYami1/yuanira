type PlaceholderPageProps = {
  title: string
  description: string
}

export default function PlaceholderPage({ title, description }: PlaceholderPageProps) {
  return (
    <section className="grid gap-2" aria-labelledby="page-title">
      <h1 id="page-title" className="text-2xl font-bold tracking-tight text-text sm:text-3xl">
        {title}
      </h1>
      <p className="text-sm text-text-muted">{description}</p>
      <div className="mt-2 rounded-2xl border border-dashed border-border bg-surface px-4 py-10 text-center text-sm text-text-muted">
        This section is ready for content.
      </div>
    </section>
  )
}
