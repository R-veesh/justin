import type { ReactNode } from 'react'

interface BadgeProps {
  children: ReactNode
  variant?: 'default' | 'success' | 'warning' | 'info'
}

const map = {
  default: 'bg-zinc-800 text-zinc-300',
  success: 'bg-emerald-900/60 text-emerald-300',
  warning: 'bg-amber-900/60 text-amber-300',
  info: 'bg-sky-900/60 text-sky-300',
}

export function Badge({ children, variant = 'default' }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${map[variant]}`}
    >
      {children}
    </span>
  )
}
