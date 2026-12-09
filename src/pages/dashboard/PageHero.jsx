/**
 * Shared MOODMAP page banner.
 * Keep the same height, text alignment, illustration box and spacing
 * across all main dashboard pages.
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
  // Tiga aset ini memiliki ruang transparan lebih besar di sekeliling karakter.
  // Perbesar artwork-nya agar skala visual setara dengan ilustrasi halaman lain.
  const characterScale = ['moody-main.png', 'moody-learn.png', 'moody-konsul.png'].includes(image)
    ? 'scale-[1.12] sm:scale-[1.18]'
    : ''

  return (
    <section className="relative isolate h-[232px] overflow-hidden rounded-3xl bg-gradient-to-br from-primary to-secondary p-5 text-white shadow-elevated sm:h-[252px] sm:p-8">
      {/* Decorative circles */}
      <div className="pointer-events-none absolute -right-12 -top-20 h-56 w-56 rounded-full bg-white/10 sm:h-64 sm:w-64" />
      <div className="pointer-events-none absolute -bottom-28 right-24 h-48 w-48 rounded-full bg-white/10 sm:right-36" />

      {/* Text uses a fixed column so every page starts at the same position. */}
      <div className="relative z-10 flex h-full w-full items-center">
        <div className="flex h-full w-[calc(100%-120px)] flex-col justify-center gap-2 sm:w-[calc(100%-204px)]">
          <span className="inline-flex w-fit max-w-full items-center rounded-full bg-white/20 px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-white sm:text-xs">
            {eyebrow}
          </span>

          {intro ? (
            <p className="text-xs font-medium text-white/80 sm:text-sm">{intro}</p>
          ) : null}

          <h1 className="line-clamp-2 font-display text-xl font-bold leading-tight text-white sm:text-3xl">
            {title}
          </h1>

          <p className="line-clamp-2 max-w-2xl text-xs leading-relaxed text-white/90 sm:text-sm">
            {description}
          </p>

          {meta ? (
            <div className="mt-1 flex min-h-6 flex-wrap items-center gap-x-4 gap-y-1 text-[10px] font-medium text-white/85 sm:text-xs">
              {meta}
            </div>
          ) : null}
        </div>
      </div>

      {/* Fixed, vertically centered illustration frame: identical dimensions on every page. */}
      <div className="pointer-events-none absolute right-2 top-1/2 z-10 flex h-[116px] w-[116px] -translate-y-1/2 items-center justify-center sm:right-4 sm:h-[196px] sm:w-[196px] md:h-[210px] md:w-[210px]">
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
