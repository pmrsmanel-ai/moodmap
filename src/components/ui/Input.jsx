
import { forwardRef } from 'react'

const Input = forwardRef(function Input(
  {
    label,
    name,
    type = 'text',
    placeholder,
    value,
    onChange,
    error,
    hint,
    required = false,
    disabled = false,
    leftIcon: LeftIcon,
    rightElement,
    className = '',
    ...props
  },
  ref
) {
  const inputId = props.id || name

  return (
    <div className="w-full space-y-1.5">
      {label && (
        <label
          htmlFor={inputId}
          className="block text-sm font-semibold text-ink"
        >
          {label}

          {required && (
            <span className="ml-1 text-danger">*</span>
          )}
        </label>
      )}

      <div
        className={`
          flex items-center gap-3
          min-h-[48px] px-3.5
          rounded-xl border bg-white
          transition-all duration-250
          ${
            error
              ? 'border-danger focus-within:ring-4 focus-within:ring-danger/10'
              : 'border-border focus-within:border-primary focus-within:ring-4 focus-within:ring-primary/10'
          }
          ${disabled ? 'bg-background opacity-60' : ''}
        `}
      >
        {LeftIcon && (
          <LeftIcon
            size={19}
            className="shrink-0 text-muted"
          />
        )}

        <input
          ref={ref}
          id={inputId}
          name={name}
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          required={required}
          disabled={disabled}
          aria-invalid={Boolean(error)}
          aria-describedby={
            error
              ? `${inputId}-error`
              : hint
                ? `${inputId}-hint`
                : undefined
          }
          className={`
            w-full min-w-0 bg-transparent
            py-3 text-sm text-ink
            placeholder:text-placeholder
            outline-none
            disabled:cursor-not-allowed
            ${className}
          `}
          {...props}
        />

        {rightElement}
      </div>

      {error && (
        <p
          id={`${inputId}-error`}
          role="alert"
          className="text-xs text-danger"
        >
          {error}
        </p>
      )}

      {!error && hint && (
        <p
          id={`${inputId}-hint`}
          className="text-xs text-muted"
        >
          {hint}
        </p>
      )}
    </div>
  )
})

export default Input
