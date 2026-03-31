import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { slideVariants } from '../lib/animations';
import { useSlideScale } from '../lib/useSlideScale';
import { SlideShell } from './SlideShell';

interface SlideLayoutProps {
  children: ReactNode;
  className?: string;
  hasAccentBar?: boolean;
  contentMode?: 'framed' | 'full';
}

export function SlideLayout({ children, className = '', hasAccentBar = true, contentMode = 'framed' }: SlideLayoutProps) {
  const { scale } = useSlideScale();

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
          style={{ transform: `scale(${scale})`, transformOrigin: 'center center' }}
        >
          <SlideShell className={className} hasAccentBar={hasAccentBar} contentMode={contentMode}>
            {children}
          </SlideShell>
        </motion.div>
      </div>
    </div>
  );
}
