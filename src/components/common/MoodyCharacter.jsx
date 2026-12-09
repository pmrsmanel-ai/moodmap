const MOODY_EXPRESSIONS = {
  main: 'moody-main.png',
  wave: 'moody-wave.png',
  happy: 'moody-happy.png',
  calm: 'moody-calm.png',
  sad: 'moody-sad.png',
  anxious: 'moody-anxious.png',
  confused: 'moody-confused.png',
  energetic: 'moody-energetic.png',
  celebrate: 'moody-celebrate.png',
  think: 'moody-think.png',
  success: 'moody-success.png',
  empty: 'moody-empty.png',
  loading: 'moody-loading.png',
  error: 'moody-error.png',
  info: 'moody-info.png',
  learn: 'moody-learn.png',
  quest: 'moody-quest.png',
  rest: 'moody-rest.png',
  konsul: 'moody-konsul.png',
  rewards: 'moody-rewards.png',
  maintenance: 'moody-maintenance.png',
}

const SIZE_CLASSES = {
  xs: 'w-16 sm:w-20',
  sm: 'w-24 sm:w-28',
  md: 'w-32 sm:w-40',
  lg: 'w-44 sm:w-56',
  xl: 'w-56 sm:w-72',
  hero: 'w-56 sm:w-72 lg:w-[340px]',
}

export default function MoodyCharacter({
  expression = 'main',
  size = 'md',
  message,
  title,
  className = '',
  imageClassName = '',
  bubbleClassName = '',
  showBubble = true,
  alt,
  priority = false,
}) {
  const selectedExpression = MOODY_EXPRESSIONS[expression]
    ? expression
    : 'main'

  const imagePath = `${import.meta.env.BASE_URL}assets/moody/${MOODY_EXPRESSIONS[selectedExpression]}`
  const sizeClass = SIZE_CLASSES[size] || SIZE_CLASSES.md

  return (
    <div
      className={`flex flex-col items-center justify-center gap-3 ${className}`}
    >
      <img
        src={imagePath}
        alt={alt || `MOODY dengan ekspresi ${selectedExpression}`}
        className={`${sizeClass} h-auto object-contain ${imageClassName}`}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : 'auto'}
        decoding="async"
      />

      {showBubble && (title || message) && (
        <div
          className={`w-full max-w-sm rounded-2xl border border-border bg-white px-5 py-4 text-center shadow-soft ${bubbleClassName}`}
        >
          {title && (
            <h3 className="font-display text-base font-bold text-primary sm:text-lg">
              {title}
            </h3>
          )}

          {message && (
            <p className="mt-1 text-sm leading-relaxed text-ink-muted">
              {message}
            </p>
          )}
        </div>
      )}
    </div>
  )
}

export { MOODY_EXPRESSIONS }
