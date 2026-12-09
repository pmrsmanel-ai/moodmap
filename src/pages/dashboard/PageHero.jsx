
/**
 * Shared MOODMAP page banner.
 * Consistent height, text alignment, illustration frame,
 * and spacing across all main dashboard pages.
 */

export default function PageHero({
  eyebrow,
  title,
  description,
  image,
  meta,
  intro,
}) {
  const imageSrc = `${import.meta.env.BASE_URL}assets/moody/${image}`

  // Aset dengan ruang transparan lebih besar di sekeliling karakter.
  // Skala disesuaikan agar ukuran visual karakter tetap konsisten.
  const characterScale = [
    'moody-main.png',
    'moody-learn.png',
    'moody-konsul.png',
  ].includes(image)
    ? 'scale-[1.12] sm:scale-[1.18]'
    : ''

  return (
    <section className="relative isolate h-[210px] overflow-hidden rounded-2xl bg-gradient-to-br from-primary to-secondary p-4 text-white shadow-elevated sm:h-[252px] sm:rounded-3xl sm:p-8">

      {/* DECORATIVE CIRCLES */}
      <div className="pointer-events-none absolute -right-12 -top-20 h-48 w-48 rounded-full bg-white/10 sm:h-64 sm:w-64" />

      <div className="pointer-events-none absolute -bottom-28 right-16 h-40 w-40 rounded-full bg-white/10 sm:right-36 sm:h-48 sm:w-48" />

      {/* TEXT CONTENT */}
      <div className="relative z-10 flex h-full w-full items-center">
        <div className="flex h-full w-[calc(100%-104px)] min-w-0 flex-col justify-center gap-1.5 sm:w-[calc(100%-204px)] sm:gap-2">

          {/* EYEBROW */}
          {eyebrow && (
            <span className="inline-flex w-fit max-w-full items-center truncate rounded-full bg-white/20 px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.12em] text-white sm:px-3 sm:py-1.5 sm:text-xs sm:tracking-[0.14em]">
              {eyebrow}
            </span>
          )}

          {/* INTRO */}
          {intro && (
            <p className="text-[11px] font-medium leading-tight text-white/80 sm:text-sm">
              {intro}
            </p>
          )}

          {/* TITLE */}
          <h1 className="line-clamp-2 font-display text-lg font-bold leading-tight text-white sm:text-3xl">
            {title}
          </h1>

          {/* DESCRIPTION */}
          <p className="line-clamp-2 max-w-2xl text-[11px] leading-relaxed text-white/90 sm:text-sm">
            {description}
          </p>

          {/* META */}
          {meta && (
            <div className="mt-0.5 flex min-h-5 flex-wrap items-center gap-x-3 gap-y-1 overflow-hidden text-[9px] font-medium leading-relaxed text-white/85 sm:mt-1 sm:min-h-6 sm:gap-x-4 sm:text-xs">
              {meta}
            </div>
          )}

        </div>
      </div>

      {/* FIXED ILLUSTRATION FRAME */}
      <div className="pointer-events-none absolute right-1 top-1/2 z-10 flex h-[104px] w-[104px] -translate-y-1/2 items-center justify-center sm:right-4 sm:h-[196px] sm:w-[196px] md:h-[210px] md:w-[210px]">

        <img
          src={imageSrc}
          alt=""
          aria-hidden="true"
          className={`h-full w-full object-contain object-center drop-shadow-md ${characterScale}`}
          loading="lazy"
          onError={(event) => {
            event.currentTarget.style.display = 'none'
          }}
        />

      </div>

    </section>
  )
}
