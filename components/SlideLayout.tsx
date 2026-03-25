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

  if (isCompact) {
    return (
      <motion.div
        variants={slideVariants}
        initial="hidden"
        animate="show"
        exit="exit"
        className={`relative min-h-screen overflow-x-hidden bg-[var(--bg-primary)] px-4 pt-5 pb-28 text-[var(--text-primary)] slide-scroll ${className}`}
      >
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(101,230,255,0.14),transparent_24%),radial-gradient(circle_at_bottom_right,rgba(169,137,255,0.14),transparent_28%)]" />
        <div className="glass-panel-strong relative mx-auto min-h-[calc(100vh-5.5rem)] max-w-6xl rounded-[28px] px-5 py-6">
          {hasAccentBar && (
            <div className="absolute inset-x-6 top-0 h-[3px] rounded-full bg-gradient-to-r from-[var(--accent-cyan)] via-[var(--accent-blue)] to-[var(--accent-violet)]" />
          )}
          {children}
        </div>
      </motion.div>
    );
  }

  return (
    <div className="fixed inset-0 overflow-hidden bg-[var(--bg-primary)]">
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-[size:32px_32px] opacity-35" />
      <div className="pointer-events-none absolute -left-32 top-[-8rem] h-[32rem] w-[32rem] rounded-full bg-[radial-gradient(circle,rgba(101,230,255,0.28),transparent_60%)] blur-[90px]" />
      <div className="pointer-events-none absolute -right-32 bottom-[-10rem] h-[34rem] w-[34rem] rounded-full bg-[radial-gradient(circle,rgba(169,137,255,0.22),transparent_60%)] blur-[96px]" />

      <div className="absolute inset-0 flex items-center justify-center px-6 py-6">
        <motion.div
          variants={slideVariants}
          initial="hidden"
          animate="show"
          exit="exit"
          className={`relative h-[900px] w-[1600px] overflow-hidden rounded-[36px] border border-white/8 bg-[linear-gradient(180deg,rgba(255,255,255,0.05),rgba(255,255,255,0.015)),linear-gradient(160deg,rgba(13,18,35,0.96),rgba(10,14,28,0.9))] shadow-[0_38px_120px_rgba(0,0,0,0.42)] ${className}`}
          style={{ transform: `scale(${scale})`, transformOrigin: 'center center' }}
        >
          <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(120deg,rgba(101,230,255,0.08),transparent_30%,transparent_70%,rgba(255,125,225,0.08)),linear-gradient(rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-[size:auto,28px_28px,28px_28px] opacity-80" />
          <div className="pointer-events-none absolute inset-[1px] rounded-[35px] bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.12),transparent_22%)] opacity-35" />
          <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-28 bg-[linear-gradient(180deg,transparent,rgba(6,9,18,0.78))]" />
          {hasAccentBar && (
            <div className="absolute left-0 top-0 bottom-0 w-[6px] rounded-r-full bg-gradient-to-b from-[var(--accent-cyan)] via-[var(--accent-blue)] to-[var(--accent-violet)]" />
          )}
          <div className="relative z-10 h-full px-[72px] pt-[68px] pb-[118px] text-[var(--text-primary)]">
            {children}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
