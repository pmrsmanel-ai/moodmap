
const LOGO_URL = `${import.meta.env.BASE_URL}assets/moody/moodmap-logo.png`

export default function FeaturePlaceholder({
  title,
  description,
}) {
  return (
    <div className="flex min-h-[45vh] items-center justify-center px-4 py-8 sm:min-h-[55vh] sm:py-12">
      <div className="w-full max-w-lg rounded-2xl border border-border bg-white p-5 text-center shadow-soft sm:rounded-card sm:p-10">

        {/* LOGO */}
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary-soft sm:mb-5 sm:h-20 sm:w-20">
          <img
            src={LOGO_URL}
            alt="Logo MOODMAP"
            className="h-14 w-14 object-contain sm:h-[70px] sm:w-[70px]"
          />
        </div>

        {/* LABEL */}
        <span className="inline-flex rounded-full bg-primary-soft px-3 py-1 text-[10px] font-semibold text-primary sm:text-xs">
          MOODMAP
        </span>

        {/* TITLE */}
        <h1 className="mt-3 font-display text-xl font-bold leading-tight text-ink sm:mt-4 sm:text-2xl">
          {title}
        </h1>

        {/* DESCRIPTION */}
        <p className="mx-auto mt-2 max-w-md text-xs leading-relaxed text-ink-muted sm:mt-3 sm:text-sm">
          {description}
        </p>

        {/* NOTICE */}
        <div className="mt-5 rounded-xl bg-background px-3 py-3 sm:mt-7 sm:px-4">
          <p className="text-[11px] font-medium leading-relaxed text-ink-secondary sm:text-xs">
            Modul ini akan dikembangkan pada tahap berikutnya.
          </p>
        </div>

      </div>
    </div>
  )
}
