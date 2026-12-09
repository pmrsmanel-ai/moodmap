
export default function Card({
  children,
  title,
  description,
  icon: Icon,
  footer,
  padding = 'md',
  hover = false,
  className = '',
  onClick,
}) {
  const paddings = {
    sm: 'p-3',
    md: 'p-4',
    lg: 'p-5 sm:p-6',
  }

  return (
    <div
      onClick={onClick}
      className={`
        w-full rounded-card border border-border-light
        bg-white shadow-card
        ${paddings[padding] || paddings.md}
        ${hover ? 'transition-all duration-250 hover:-translate-y-1 hover:shadow-elevated' : ''}
        ${onClick ? 'cursor-pointer' : ''}
        ${className}
      `}
    >
      {(title || description || Icon) && (
        <div className="mb-4 flex items-start gap-3">
          {Icon && (
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary-soft text-primary">
              <Icon size={20} />
            </div>
          )}

          <div className="min-w-0 flex-1">
            {title && (
              <h3 className="text-base font-bold text-ink">
                {title}
              </h3>
            )}

            {description && (
              <p className="mt-1 text-sm text-ink-muted">
                {description}
              </p>
            )}
          </div>
        </div>
      )}

      {children}

      {footer && (
        <div className="mt-4 border-t border-border-light pt-3">
          {footer}
        </div>
      )}
    </div>
  )
}
