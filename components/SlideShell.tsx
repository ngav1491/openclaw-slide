import type { ReactNode } from 'react';

interface SlideShellProps {
  children: ReactNode;
  className?: string;
  hasAccentBar?: boolean;
  contentMode?: 'framed' | 'full';
}

export function SlideShell({ children, className = '', hasAccentBar = true, contentMode = 'framed' }: SlideShellProps) {
  const contentClassName =
    contentMode === 'full'
      ? 'relative z-10 h-full text-[var(--text-primary)]'
      : 'relative z-10 h-full px-[96px] pt-[84px] pb-[136px] text-[var(--text-primary)] compact-slide';

  return (
    <div
      className={`relative h-[1080px] w-[1920px] overflow-hidden rounded-[var(--radius-3xl)] border border-white/8 bg-[linear-gradient(180deg,rgba(255,255,255,0.065),rgba(255,255,255,0.018)),linear-gradient(160deg,rgba(12,18,35,0.965),rgba(8,12,25,0.94))] shadow-[0_45px_140px_rgba(0,0,0,0.5)] ${className}`}
    >
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(120deg,rgba(101,230,255,0.08),transparent_28%,transparent_72%,rgba(255,125,225,0.075)),linear-gradient(rgba(255,255,255,0.026)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.026)_1px,transparent_1px)] bg-[size:auto,28px_28px,28px_28px] opacity-80" />
      <div className="pointer-events-none absolute inset-[1px] rounded-[calc(var(--radius-3xl)-1px)] bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.14),transparent_22%)] opacity-45" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-[linear-gradient(180deg,rgba(255,255,255,0.08),transparent)] opacity-40" />
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-32 bg-[linear-gradient(180deg,transparent,rgba(6,9,18,0.78))]" />
      {hasAccentBar && (
        <div className="absolute bottom-0 left-0 top-0 w-[6px] rounded-r-full bg-gradient-to-b from-[var(--accent-cyan)] via-[var(--accent-blue)] to-[var(--accent-violet)]" />
      )}
      <div className={contentClassName}>
        <div className="slide-safe h-full">{children}</div>
      </div>
    </div>
  );
}
