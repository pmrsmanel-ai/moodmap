
import { Loader2 } from 'lucide-react'

const variants = {
  primary:
    'bg-primary text-white hover:bg-primary-dark shadow-sm',

  secondary:
    'bg-secondary-soft text-primary hover:bg-primary-light',

  outline:
    'border border-border bg-white text-ink hover:bg-background',

  ghost:
    'bg-transparent text-ink-secondary hover:bg-primary-soft hover:text-primary',

  danger:
    'bg-danger text-white hover:opacity-90',
}

const sizes = {
  sm: 'px-3 py-2 text-xs min-h-[36px]',
  md: 'px-4 py-2.5 text-sm min-h-[44px]',
  lg: 'px-6 py-3 text-base min-h-[48px]',
}

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled = false,
  fullWidth = false,
  leftIcon: LeftIcon,
  rightIcon: RightIcon,
  type = 'button',
  className = '',
  ...props
}) {
  const isDisabled = disabled || loading

  return (
    <button
      type={type}
      disabled={isDisabled}
      aria-busy={loading}
      className={`
        inline-flex items-center justify-center gap-2
        rounded-button font-semibold
        transition-all duration-250
        focus-visible:outline-none
        focus-visible:ring-4
        focus-visible:ring-primary/20
        active:scale-[0.98]
        disabled:opacity-50
        disabled:pointer-events-none
        ${variants[variant] || variants.primary}
        ${sizes[size] || sizes.md}
        ${fullWidth ? 'w-full' : ''}
        ${className}
      `}
      {...props}
    >
      {loading ? (
        <Loader2 size={18} className="animate-spin" />
      ) : LeftIcon ? (
        <LeftIcon size={18} />
      ) : null}

      <span>{children}</span>

      {!loading && RightIcon && (
        <RightIcon size={18} />
      )}
    </button>
  )
}
