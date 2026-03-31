import type { ReactNode } from 'react';

interface GlassCardProps {
  title: string;
  subtitle?: string;
  icon?: ReactNode;
  children?: ReactNode;
  className?: string;
  accent?: 'cyan' | 'blue' | 'violet' | 'green' | 'gold' | 'pink' | 'danger' | 'neutral';
  compact?: boolean;
  titleFontSize?: number;
  subtitleFontSize?: number;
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
  titleFontSize,
  subtitleFontSize,
}: GlassCardProps) {
  const accentClasses = accentMap[accent];

  return (
    <div className={`glass-panel card-elevated relative overflow-hidden rounded-[var(--radius-xl)] ${compact ? 'p-4' : 'p-6'} ${className}`}>
      <div className={`absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r ${accentClasses}`} />
      <div className="absolute -right-10 top-[-2.5rem] h-24 w-24 rounded-full bg-white/6 blur-2xl" />
      <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.05),transparent_38%)] opacity-50" />

      {(icon || title || subtitle) && (
        <div className={`${compact ? 'mb-3' : 'mb-4'} relative z-10`}>
          {icon && <div className={`mb-3 inline-flex rounded-2xl border border-white/8 bg-white/6 p-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] ${accentClasses.split(' ').pop()}`}>{icon}</div>}
          <h3 className="break-words whitespace-pre-wrap font-bold tracking-tight text-white" style={{ fontSize: titleFontSize ? `${titleFontSize}px` : undefined }}>{title}</h3>
          {subtitle && <p className="mt-2 break-words whitespace-pre-wrap leading-6 text-[var(--text-muted)]" style={{ fontSize: subtitleFontSize ? `${subtitleFontSize}px` : undefined }}>{subtitle}</p>}
        </div>
      )}

      {children && <div className="relative z-10 text-sm leading-6 text-[var(--text-secondary)]">{children}</div>}
    </div>
  );
}
