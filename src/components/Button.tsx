import type { ReactNode } from 'react'

type ButtonVariant = 'gold' | 'ghost' | 'line'

type ButtonProps = {
  children: ReactNode
  type?: 'button' | 'submit'
  variant?: ButtonVariant
  disabled?: boolean
  className?: string
  onClick?: () => void
}

const VARIANT_CLASS: Record<ButtonVariant, string> = {
  gold: 'bg-gradient-to-r from-gold to-molten text-void shadow-[0_0_28px_rgba(239,108,31,0.22)] hover:brightness-110',
  ghost: 'bg-transparent text-cream hover:bg-panel',
  line: 'border border-line bg-ink/50 text-cream hover:border-gold/40 hover:text-gold',
}

export function Button({
  children,
  type = 'button',
  variant = 'gold',
  disabled = false,
  className = '',
  onClick,
}: ButtonProps) {
  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={`inline-flex items-center justify-center gap-2 rounded-sm px-4 py-2.5 text-sm font-semibold tracking-wide transition disabled:cursor-not-allowed disabled:opacity-40 ${VARIANT_CLASS[variant]} ${className}`}
    >
      {children}
    </button>
  )
}
