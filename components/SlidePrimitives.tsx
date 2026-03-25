import type { ReactNode } from 'react';

interface SlideHeaderProps {
  eyebrow: string;
  title: ReactNode;
  description: ReactNode;
  align?: 'left' | 'center';
  className?: string;
}

interface AccentBadgeProps {
  children: ReactNode;
  tone?: 'cyan' | 'blue' | 'violet' | 'green' | 'gold' | 'pink';
}

interface ImagePanelProps {
  src: string;
  alt: string;
  caption?: string;
  className?: string;
}

interface BulletListProps {
  items: string[];
  className?: string;
}

const toneMap = {
  cyan: 'text-[var(--accent-cyan)] border-[var(--accent-cyan)]/25 bg-[var(--accent-cyan)]/10',
  blue: 'text-[var(--accent-blue)] border-[var(--accent-blue)]/25 bg-[var(--accent-blue)]/10',
  violet: 'text-[var(--accent-violet)] border-[var(--accent-violet)]/25 bg-[var(--accent-violet)]/10',
  green: 'text-[var(--accent-green)] border-[var(--accent-green)]/25 bg-[var(--accent-green)]/10',
  gold: 'text-[var(--accent-gold)] border-[var(--accent-gold)]/25 bg-[var(--accent-gold)]/10',
  pink: 'text-[var(--accent-pink)] border-[var(--accent-pink)]/25 bg-[var(--accent-pink)]/10',
} as const;

export function SlideHeader({ eyebrow, title, description, align = 'left', className = '' }: SlideHeaderProps) {
  const alignment = align === 'center' ? 'items-center text-center' : 'items-start text-left';

  return (
    <div className={`flex flex-col ${alignment} ${className}`}>
      <span className="eyebrow-pill">{eyebrow}</span>
      <div className="mt-5 max-w-[820px] text-[3.55rem] font-extrabold leading-[1.02] tracking-[-0.05em] text-white lg:text-[4.1rem]">
        {title}
      </div>
      <div className="mt-5 max-w-[760px] text-[1.08rem] leading-8 text-[var(--text-secondary)] lg:text-[1.12rem]">
        {description}
      </div>
    </div>
  );
}

export function AccentBadge({ children, tone = 'cyan' }: AccentBadgeProps) {
  return (
    <span className={`inline-flex items-center rounded-full border px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] ${toneMap[tone]}`}>
      {children}
    </span>
  );
}

export function ImagePanel({ src, alt, caption, className = '' }: ImagePanelProps) {
  return (
    <div className={`glass-panel-strong relative overflow-hidden rounded-[30px] p-3 ${className}`}>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(101,230,255,0.12),transparent_26%)]" />
      <div className="relative overflow-hidden rounded-[24px] border border-white/8 bg-[var(--bg-secondary)]">
        <img src={src} alt={alt} className="image-fade h-full w-full object-cover" />
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(5,9,18,0.04),rgba(5,9,18,0.22)_62%,rgba(5,9,18,0.82))]" />
        {caption && (
          <div className="absolute bottom-0 left-0 right-0 px-5 py-4 text-sm leading-6 text-white/82">
            {caption}
          </div>
        )}
      </div>
    </div>
  );
}

export function BulletList({ items, className = '' }: BulletListProps) {
  return (
    <div className={`space-y-3 ${className}`}>
      {items.map((item) => (
        <div key={item} className="glass-panel flex items-start gap-3 rounded-[22px] px-4 py-3">
          <span className="mt-2 h-2.5 w-2.5 shrink-0 rounded-full bg-gradient-to-br from-[var(--accent-cyan)] to-[var(--accent-blue)]" />
          <p className="text-[0.98rem] leading-7 text-[var(--text-secondary)]">{item}</p>
        </div>
      ))}
    </div>
  );
}
