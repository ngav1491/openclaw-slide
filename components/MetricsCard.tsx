interface MetricsCardProps {
  metric: string;
  label: string;
  description?: string;
  accentColor?: 'cyan' | 'blue' | 'violet' | 'green' | 'gold';
  className?: string;
}

const accentMap = {
  cyan: 'text-[var(--accent-cyan)]',
  blue: 'text-[var(--accent-blue)]',
  violet: 'text-[var(--accent-violet)]',
  green: 'text-[var(--accent-green)]',
  gold: 'text-[var(--accent-gold)]',
} as const;

const glowMap = {
  cyan: 'bg-[var(--accent-cyan)]/12',
  blue: 'bg-[var(--accent-blue)]/12',
  violet: 'bg-[var(--accent-violet)]/12',
  green: 'bg-[var(--accent-green)]/12',
  gold: 'bg-[var(--accent-gold)]/12',
} as const;

export function MetricsCard({
  metric,
  label,
  description,
  accentColor = 'cyan',
  className = '',
}: MetricsCardProps) {
  return (
    <div className={`glass-panel card-elevated relative overflow-hidden rounded-[26px] p-5 ${className}`}>
      <div className={`absolute -right-8 top-[-2rem] h-24 w-24 rounded-full blur-3xl ${glowMap[accentColor]}`} />
      <div className="absolute inset-x-5 top-0 h-px bg-white/8" />
      <p className={`relative z-10 text-[2.25rem] font-extrabold tracking-[-0.05em] ${accentMap[accentColor]}`}>{metric}</p>
      <p className="relative z-10 mt-1 text-[0.78rem] font-semibold uppercase tracking-[0.18em] text-white/88">{label}</p>
      {description && <p className="relative z-10 mt-3 text-sm leading-6 text-[var(--text-muted)]">{description}</p>}
    </div>
  );
}
