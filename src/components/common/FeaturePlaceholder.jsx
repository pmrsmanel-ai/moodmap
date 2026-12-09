import { Sparkles } from 'lucide-react'

export default function FeaturePlaceholder({
  title,
  description,
}) {
  return (
    <div className="flex min-h-[55vh] items-center justify-center">
      <div className="w-full max-w-lg rounded-card border border-border bg-white p-8 text-center shadow-soft sm:p-10">

        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary-soft text-primary">
          <Sparkles size={30} />
        </div>

        <span className="mb-3 inline-block rounded-full bg-primary-soft px-3 py-1 text-xs font-semibold text-primary">
          MOODMAP
        </span>

        <h1 className="mb-3 font-display text-2xl font-bold text-ink">
          {title}
        </h1>

        <p className="text-sm leading-relaxed text-ink-muted">
          {description}
        </p>

        <div className="mt-7 rounded-xl bg-background px-4 py-3">
          <p className="text-xs font-medium text-ink-secondary">
            Modul ini akan dikembangkan pada tahap berikutnya.
          </p>
        </div>

      </div>
    </div>
  )
}
