import { useState, type ReactNode } from 'react';
import { CheckCircle2 } from 'lucide-react';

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
  fit?: 'cover' | 'contain';
  /** Size variant for consistent sizing across slides */
  size?: 'compact' | 'sm' | 'md' | 'lg' | 'xl';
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
    <div className={`slide-header-safe flex flex-col ${alignment} ${className}`}>
      <span className="eyebrow-pill">{eyebrow}</span>
      <div className="mt-5 max-w-[960px] text-[3.25rem] font-extrabold leading-[0.98] tracking-[-0.06em] text-white lg:text-[4.55rem]">
        {title}
      </div>
      <div className="mt-5 max-w-[820px] text-[1rem] leading-7 text-[var(--text-secondary)] lg:text-[1.06rem] lg:leading-8">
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

const sizeMap = {
  compact: 'max-h-[260px]',
  sm: 'max-h-[280px]',
  md: 'max-h-[320px]',
  lg: 'max-h-[380px]',
  xl: 'max-h-[420px]',
} as const;

export function ImagePanel({ src, alt, caption, className = '', fit = 'cover', size }: ImagePanelProps) {
  const [hasError, setHasError] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const sizeClass = size ? sizeMap[size] : '';

  return (
    <div className={`slide-image-safe glass-panel-strong relative overflow-hidden rounded-[var(--radius-2xl)] p-3 ${sizeClass} ${className}`}>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(101,230,255,0.12),transparent_26%)]" />
      <div className="relative h-full overflow-hidden rounded-[24px] border border-white/8 bg-[var(--bg-secondary)]">
        {hasError ? (
          <div className="flex h-full min-h-[260px] items-end bg-[radial-gradient(circle_at_top_left,rgba(101,230,255,0.14),transparent_22%),radial-gradient(circle_at_80%_20%,rgba(169,137,255,0.18),transparent_26%),linear-gradient(145deg,rgba(8,13,26,0.95),rgba(14,20,39,0.9))] p-6">
            <div className="max-w-[28rem] rounded-[22px] border border-white/10 bg-black/20 px-5 py-4 backdrop-blur-md">
              <p className="text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-[var(--accent-cyan)]">Image placeholder</p>
              <p className="mt-3 text-base leading-7 text-white/80">Asset chưa tải được. Layout vẫn giữ nguyên để không làm vỡ nhịp thị giác của slide.</p>
            </div>
          </div>
        ) : (
          <>
            {isLoading && (
              <div className="absolute inset-0 flex items-center justify-center bg-[var(--bg-secondary)]">
                <div className="h-8 w-8 animate-spin rounded-full border-2 border-[var(--accent-cyan)] border-t-transparent" />
              </div>
            )}
            <img 
              src={src} 
              alt={alt} 
              className={`image-fade h-full w-full ${fit === 'contain' ? 'object-contain' : 'object-cover'} ${isLoading ? 'opacity-0' : 'opacity-100'} transition-opacity duration-300`} 
              onError={() => setHasError(true)}
              onLoad={() => setIsLoading(false)}
            />
          </>
        )}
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
    <div className={`slide-bullet-safe space-y-[var(--space-3)] ${className}`}>
      {items.map((item) => (
        <div key={item} className="glass-panel flex items-start gap-4 rounded-[var(--radius-lg)] px-4 py-3.5">
          <span className="mt-1.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/5 text-[var(--accent-cyan)]">
            <CheckCircle2 size={14} />
          </span>
          <p className="text-[1rem] leading-7 text-[var(--text-secondary)]">{item}</p>
        </div>
      ))}
    </div>
  );
}
