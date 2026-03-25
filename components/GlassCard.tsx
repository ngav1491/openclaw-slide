import type { ReactNode } from 'react';

interface GlassCardProps {
  title: string;
  subtitle?: string;
  icon?: ReactNode;
  children?: ReactNode;
  className?: string;
  accent?: 'cyan' | 'blue' | 'violet' | 'green' | 'gold' | 'pink' | 'danger' | 'neutral';
  compact?: boolean;
}

const accentMap = {
  cyan: 'from-[var(--accent-cyan)] to-[var(--accent-blue)] text-[var(--accent-cyan)]',
  blue: 'from-[var(--accent-blue)] to-[var(--accent-violet)] text-[var(--accent-blue)]',
  violet: 'from-[var(--accent-violet)] to-[var(--accent-pink)] text-[var(--accent-violet)]',
  green: 'from-[var(--accent-green)] to-[var(--accent-cyan)] text-[var(--accent-green)]',
  gold: 'from-[var(--accent-gold)] to-[var(--accent-pink)] text-[var(--accent-gold)]',
  pink: 'from-[var(--accent-pink)] to-[var(--accent-violet)] text-[var(--accent-pink)]',
  danger: 'from-[var(--accent-danger)] to-[var(--accent-pink)] text-[var(--accent-danger)]',
  neutral: 'from-white/70 to-white/10 text-white',
} as const;

export function GlassCard({
  title,
  subtitle,
  icon,
  children,
  className = '',
  accent = 'cyan',
  compact = false,
}: GlassCardProps) {
  const accentClasses = accentMap[accent];

  return (
    <div className={`glass-panel relative overflow-hidden rounded-[26px] ${compact ? 'p-4' : 'p-6'} ${className}`}>
      <div className={`absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r ${accentClasses}`} />
      <div className="absolute -right-10 top-[-2.5rem] h-24 w-24 rounded-full bg-white/6 blur-2xl" />

      {(icon || title || subtitle) && (
        <div className={`${compact ? 'mb-3' : 'mb-4'} relative z-10`}>
          {icon && <div className={`mb-3 inline-flex rounded-2xl bg-white/5 p-3 ${accentClasses.split(' ').pop()}`}>{icon}</div>}
          <h3 className={`${compact ? 'text-lg' : 'text-[1.35rem]'} font-bold tracking-tight text-white`}>{title}</h3>
          {subtitle && <p className="mt-2 text-sm leading-6 text-[var(--text-muted)]">{subtitle}</p>}
        </div>
      )}

      {children && <div className="relative z-10 text-sm leading-6 text-[var(--text-secondary)]">{children}</div>}
    </div>
  );
}
