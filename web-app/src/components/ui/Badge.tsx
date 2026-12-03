import type { HTMLAttributes } from 'react';

export type BadgeVariant = 'accent' | 'amber' | 'success' | 'warning' | 'danger' | 'neutral';

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
}

const badgeStyles: Record<BadgeVariant, string> = {
  accent: 'bg-[#FF5500]/12 text-[#FF8C00] border-[#FF5500]/25',
  amber: 'bg-[#FFAA00]/12 text-[#FFAA00] border-[#FFAA00]/25',
  success: 'bg-emerald-500/12 text-emerald-400 border-emerald-500/25',
  warning: 'bg-amber-500/12 text-amber-400 border-amber-500/25',
  danger: 'bg-rose-500/12 text-rose-400 border-rose-500/25',
  neutral: 'bg-[var(--bg-surface-elevated)] text-[var(--text-secondary)] border-[var(--border-subtle)]',
};

export function Badge({ variant = 'neutral', className = '', children, ...props }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold tracking-wide ${badgeStyles[variant]} ${className}`}
      {...props}
    >
      {children}
    </span>
  );
}
