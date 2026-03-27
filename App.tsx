import { useEffect, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { slideManifest } from './slides';

const sectionManifest = [
  { label: 'Foundation', range: [0, 2] },
  { label: 'Runtime', range: [3, 7] },
  { label: 'Governance', range: [8, 12] },
] as const;

export default function App() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === ' ') {
        setCurrentSlide((prev) => Math.min(slideManifest.length - 1, prev + 1));
      } else if (e.key === 'ArrowLeft') {
        setCurrentSlide((prev) => Math.max(0, prev - 1));
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleClick = (e: React.MouseEvent) => {
    const target = e.target as HTMLElement;
    if (target.closest('[data-no-nav="true"]')) return;

    const isRightHalf = e.clientX > window.innerWidth / 2;
    if (isRightHalf) {
      setCurrentSlide((prev) => Math.min(slideManifest.length - 1, prev + 1));
    } else {
      setCurrentSlide((prev) => Math.max(0, prev - 1));
    }
  };

  const current = slideManifest[currentSlide];
  const CurrentSlideComponent = current.component;
  const progress = ((currentSlide + 1) / slideManifest.length) * 100;
  const currentSection = sectionManifest.find(({ range }) => currentSlide >= range[0] && currentSlide <= range[1]) ?? sectionManifest[0];

  return (
    <div className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)]" onClick={handleClick}>
      <AnimatePresence mode="wait">
        <CurrentSlideComponent key={current.id} />
      </AnimatePresence>

      <div className="pointer-events-none fixed bottom-0 left-0 z-50 h-[5px] w-full bg-white/6">
        <div
          className="relative h-full bg-gradient-to-r from-[var(--accent-cyan)] via-[var(--accent-blue)] to-[var(--accent-violet)] transition-all duration-500 ease-out"
          style={{ width: `${progress}%` }}
        >
          <div className="absolute right-0 top-1/2 h-3.5 w-3.5 -translate-y-1/2 translate-x-1/2 rounded-full bg-[var(--accent-cyan)] shadow-[0_0_18px_rgba(101,230,255,0.85)]" />
        </div>
      </div>

      <div className="pointer-events-none fixed left-0 right-0 top-5 z-50 hidden px-8 lg:block">
        <div className="mx-auto flex max-w-[1420px] items-center justify-between rounded-full border border-white/8 bg-[rgba(8,11,22,0.44)] px-5 py-3 text-xs uppercase tracking-[0.2em] text-white/58 backdrop-blur-md">
          <span className="flex items-center gap-3">
            <span className="rounded-full border border-white/10 px-3 py-1 text-[0.68rem] text-white/45">OpenClaw</span>
            <span>Technical architecture narrative</span>
          </span>
          <span className="text-[var(--accent-cyan)]/90">{currentSection.label}</span>
        </div>
      </div>

      <div className="pointer-events-none fixed bottom-5 left-0 right-0 z-50 hidden px-8 lg:block">
        <div className="mx-auto flex max-w-[1420px] items-center justify-between rounded-full border border-white/8 bg-[rgba(8,11,22,0.46)] px-5 py-3 text-sm text-white/70 backdrop-blur-md">
          <div className="flex items-center gap-3 text-white/52">
            <span className="rounded-full border border-white/10 px-3 py-1 text-[0.72rem] uppercase tracking-[0.2em]">← / →</span>
            <span>Điều hướng bằng phím mũi tên hoặc bấm hai nửa màn hình</span>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              {sectionManifest.map((section) => {
                const active = section.label === currentSection.label;

                return (
                  <span
                    key={section.label}
                    className={`h-1.5 rounded-full transition-all duration-300 ${active ? 'w-10 bg-[var(--accent-cyan)]' : 'w-4 bg-white/14'}`}
                  />
                );
              })}
            </div>
            <span className="text-white/30">•</span>
            <span className="text-[var(--accent-cyan)] uppercase tracking-[0.18em]">{current.label}</span>
            <span className="text-white/30">•</span>
            <span className="text-white/55">Slide {currentSlide + 1} / {slideManifest.length}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
