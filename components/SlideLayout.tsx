import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { slideVariants } from '../lib/animations';
import { useSlideScale } from '../lib/useSlideScale';

interface SlideLayoutProps {
  children: ReactNode;
  className?: string;
  hasAccentBar?: boolean;
}

export function SlideLayout({ children, className = '', hasAccentBar = true }: SlideLayoutProps) {
  const { scale, isCompact } = useSlideScale();

  return (
    <div className="fixed inset-0 overflow-hidden bg-[var(--bg-primary)]">
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.028)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.028)_1px,transparent_1px)] bg-[size:36px_36px] opacity-35" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(111,245,255,0.16),transparent_24%),radial-gradient(circle_at_80%_18%,rgba(125,154,255,0.12),transparent_24%),radial-gradient(circle_at_50%_100%,rgba(255,126,209,0.09),transparent_28%)]" />
      <div className="pointer-events-none absolute -left-32 top-[-8rem] h-[32rem] w-[32rem] rounded-full bg-[radial-gradient(circle,rgba(101,230,255,0.28),transparent_60%)] blur-[90px]" />
      <div className="pointer-events-none absolute -right-32 bottom-[-10rem] h-[34rem] w-[34rem] rounded-full bg-[radial-gradient(circle,rgba(169,137,255,0.22),transparent_60%)] blur-[96px]" />

      <div className="absolute inset-0 flex items-center justify-center px-4 py-4 sm:px-6 sm:py-6">
        <motion.div
          variants={slideVariants}
          initial="hidden"
          animate="show"
          exit="exit"
          className={`relative h-[1080px] w-[1920px] overflow-hidden rounded-[44px] border border-white/8 bg-[linear-gradient(180deg,rgba(255,255,255,0.065),rgba(255,255,255,0.018)),linear-gradient(160deg,rgba(12,18,35,0.965),rgba(8,12,25,0.94))] shadow-[0_45px_140px_rgba(0,0,0,0.5)] ${className}`}
          style={{ transform: `scale(${scale})`, transformOrigin: 'center center' }}
        >
          <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(120deg,rgba(101,230,255,0.08),transparent_28%,transparent_72%,rgba(255,125,225,0.075)),linear-gradient(rgba(255,255,255,0.026)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.026)_1px,transparent_1px)] bg-[size:auto,28px_28px,28px_28px] opacity-80" />
          <div className="pointer-events-none absolute inset-[1px] rounded-[43px] bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.14),transparent_22%)] opacity-45" />
          <div className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-[linear-gradient(180deg,rgba(255,255,255,0.08),transparent)] opacity-40" />
          <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-32 bg-[linear-gradient(180deg,transparent,rgba(6,9,18,0.78))]" />
          {hasAccentBar && (
            <div className="absolute left-0 top-0 bottom-0 w-[6px] rounded-r-full bg-gradient-to-b from-[var(--accent-cyan)] via-[var(--accent-blue)] to-[var(--accent-violet)]" />
          )}
          <div className={`relative z-10 h-full px-[96px] pt-[84px] pb-[136px] text-[var(--text-primary)] ${isCompact ? 'compact-slide' : ''}`}>
            <div className="slide-safe h-full">
              {children}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
