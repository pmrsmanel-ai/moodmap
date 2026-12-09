
import { UserRound } from 'lucide-react'

const sizes = {
  sm: 'h-8 w-8 text-xs',
  md: 'h-10 w-10 text-sm',
  lg: 'h-12 w-12 text-base',
  xl: 'h-16 w-16 text-xl',
  '2xl': 'h-20 w-20 text-2xl',
}

function getInitials(name) {
  if (!name) return ''

  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase()
}

export default function Avatar({
  src,
  name,
  size = 'md',
  className = '',
}) {
  const initials = getInitials(name)

  return (
    <div
      className={`
        relative flex shrink-0 items-center justify-center
        overflow-hidden rounded-full
        bg-primary-soft text-primary font-bold
        ${sizes[size] || sizes.md}
        ${className}
      `}
      role="img"
      aria-label={name ? `Foto profil ${name}` : 'Avatar pengguna'}
    >
      {src ? (
        <img
          src={src}
          alt=""
          className="h-full w-full object-cover"
        />
      ) : initials ? (
        initials
      ) : (
        <UserRound className="h-1/2 w-1/2" />
      )}
    </div>
  )
}
