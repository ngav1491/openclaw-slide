import { useEffect, useState, useCallback, useRef } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { slideManifest } from './slides';
import { LayoutGrid, X, ChevronLeft, ChevronRight } from 'lucide-react';
import Slide1EditorPage from './editor/slide1/Slide1EditorPage';

const sectionManifest = [
  { label: 'Foundation', range: [0, 1], color: 'var(--accent-cyan)' },
  { label: 'Runtime', range: [2, 7], color: 'var(--accent-blue)' },
  { label: 'Governance', range: [8, 12], color: 'var(--accent-violet)' },
] as const;

// Slide Overview Modal Component
function SlideOverview({ current, onSelect, onClose }: { current: number; onSelect: (index: number) => void; onClose: () => void }) {
  const currentSection = sectionManifest.find(({ range }) => current >= range[0] && current <= range[1]) ?? sectionManifest[0];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.95, opacity: 0 }}
        transition={{ duration: 0.2 }}
        className="glass-panel-strong mx-4 max-h-[85vh] w-full max-w-6xl overflow-hidden rounded-[32px] p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-white">Slide Overview</h2>
            <p className="mt-1 text-sm text-white/60">Press number key or click to jump to slide</p>
          </div>
          <button
            onClick={onClose}
            className="rounded-full bg-white/10 p-2 text-white/70 transition-colors hover:bg-white/20 hover:text-white"
            aria-label="Close overview"
          >
            <X size={20} />
          </button>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 overflow-y-auto max-h-[60vh] pr-2">
          {slideManifest.map((slide, index) => {
            const isActive = index === current;
            const isInSection = index >= currentSection.range[0] && index <= currentSection.range[1];

            return (
              <button
                key={slide.id}
                onClick={() => { onSelect(index); onClose(); }}
                className={`
                  group relative overflow-hidden rounded-2xl p-4 text-left transition-all duration-200
                  ${isActive
                    ? 'bg-gradient-to-br from-[var(--accent-cyan)]/20 to-[var(--accent-blue)]/20 border-2 border-[var(--accent-cyan)]'
                    : 'glass-panel border border-transparent hover:border-white/20'
                  }
                `}
              >
                <div className="absolute right-2 top-2 text-[10px] font-bold text-white/30">
                  {String(index + 1).padStart(2, '0')}
                </div>
                <div className={`
                  w-8 h-8 rounded-xl flex items-center justify-center mb-2
                  ${isActive ? 'bg-[var(--accent-cyan)]/20 text-[var(--accent-cyan)]' : 'bg-white/5 text-white/50'}
                `}>
                  <LayoutGrid size={14} />
                </div>
                <p className={`text-xs font-medium leading-tight ${isActive ? 'text-[var(--accent-cyan)]' : 'text-white/80'}`}>
                  {slide.label}
                </p>
                {isInSection && !isActive && (
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-[var(--accent-cyan)] to-[var(--accent-blue)] opacity-30" />
                )}
              </button>
            );
          })}
        </div>

        <div className="mt-4 flex items-center gap-4 text-xs text-white/40">
          <div className="flex items-center gap-2">
            <div className="h-2 w-2 rounded-full bg-[var(--accent-cyan)]" />
            <span>{currentSection.label} Section</span>
          </div>
          <span>•</span>
          <span>Slide {current + 1} of {slideManifest.length}</span>
        </div>
      </motion.div>
    </motion.div>
  );
}

// Keyboard shortcuts hint component
function KeyboardHints({ show }: { show: boolean }) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 10 }}
          className="fixed bottom-24 left-1/2 z-[60] -translate-x-1/2 rounded-2xl border border-white/10 bg-black/60 px-5 py-3 backdrop-blur-md"
        >
          <div className="flex items-center gap-6 text-xs text-white/60">
            <span className="flex items-center gap-2">
              <kbd className="rounded bg-white/10 px-2 py-1 font-mono">← →</kbd>
              <span>Navigate</span>
            </span>
            <span className="flex items-center gap-2">
              <kbd className="rounded bg-white/10 px-2 py-1 font-mono">Home</kbd>
              <span>First</span>
            </span>
            <span className="flex items-center gap-2">
              <kbd className="rounded bg-white/10 px-2 py-1 font-mono">End</kbd>
              <span>Last</span>
            </span>
            <span className="flex items-center gap-2">
              <kbd className="rounded bg-white/10 px-2 py-1 font-mono">O</kbd>
              <span>Overview</span>
            </span>
            <span className="flex items-center gap-2">
              <kbd className="rounded bg-white/10 px-2 py-1 font-mono">Esc</kbd>
              <span>Close</span>
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default function App() {
  const [routeHash, setRouteHash] = useState(() => window.location.hash);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [showOverview, setShowOverview] = useState(false);
  const [showKeyboardHints, setShowKeyboardHints] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const isEditorRoute = routeHash === '#/editor/slide-1';

  useEffect(() => {
    const handleHashChange = () => setRouteHash(window.location.hash);
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const goToSlide = useCallback((index: number) => {
    setCurrentSlide(Math.max(0, Math.min(slideManifest.length - 1, index)));
  }, []);

  const toggleOverview = useCallback(() => {
    setShowOverview(prev => !prev);
  }, []);

  useEffect(() => {
    if (isEditorRoute) return;
    // Show keyboard hints briefly on first load
    const timer = setTimeout(() => setShowKeyboardHints(true), 1000);
    const hideTimer = setTimeout(() => setShowKeyboardHints(false), 5000);
    return () => {
      clearTimeout(timer);
      clearTimeout(hideTimer);
    };
  }, [isEditorRoute]);

  useEffect(() => {
    if (isEditorRoute) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      // Don't trigger navigation when typing in inputs
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;

      // Close overview on Escape
      if (e.key === 'Escape') {
        if (showOverview) {
          setShowOverview(false);
          return;
        }
      }

      // Toggle overview
      if (e.key === 'o' || e.key === 'O') {
        toggleOverview();
        return;
      }

      // Number keys for quick navigation (1-9 for first 9 slides)
      if (e.key >= '1' && e.key <= '9') {
        const num = parseInt(e.key) - 1;
        if (num < slideManifest.length) {
          goToSlide(num);
        }
        return;
      }

      // Navigation keys
      switch (e.key) {
        case 'ArrowRight':
        case ' ':
          e.preventDefault();
          goToSlide(currentSlide + 1);
          break;
        case 'ArrowLeft':
          e.preventDefault();
          goToSlide(currentSlide - 1);
          break;
        case 'Home':
          e.preventDefault();
          goToSlide(0);
          break;
        case 'End':
          e.preventDefault();
          goToSlide(slideManifest.length - 1);
          break;
        case 'ArrowDown':
          e.preventDefault();
          goToSlide(currentSlide + 3);
          break;
        case 'ArrowUp':
          e.preventDefault();
          goToSlide(currentSlide - 3);
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentSlide, goToSlide, isEditorRoute, showOverview, toggleOverview]);

  // Touch/swipe support for mobile
  const handleTouchStart = (e: React.TouchEvent) => {
    if (isEditorRoute) return;
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (isEditorRoute) return;
    if (touchStartX.current === null) return;

    const touchEndX = e.changedTouches[0].clientX;
    const diff = touchStartX.current - touchEndX;
    const threshold = 50; // minimum swipe distance

    if (Math.abs(diff) > threshold) {
      if (diff > 0) {
        // Swipe left = next slide
        goToSlide(currentSlide + 1);
      } else {
        // Swipe right = previous slide
        goToSlide(currentSlide - 1);
      }
    }

    touchStartX.current = null;
  };

  const handleClick = (e: React.MouseEvent) => {
    if (isEditorRoute) return;
    const target = e.target as HTMLElement;
    if (target.closest('[data-no-nav="true"]') || target.closest('button')) return;
    if (showOverview) return;

    const isRightHalf = e.clientX > window.innerWidth / 2;
    if (isRightHalf) {
      goToSlide(currentSlide + 1);
    } else {
      goToSlide(currentSlide - 1);
    }
  };

  if (isEditorRoute) {
    return <Slide1EditorPage />;
  }

  const current = slideManifest[currentSlide];
  const CurrentSlideComponent = current.component;
  const progress = ((currentSlide + 1) / slideManifest.length) * 100;
  const currentSection = sectionManifest.find(({ range }) => currentSlide >= range[0] && currentSlide <= range[1]) ?? sectionManifest[0];

  return (
    <div
      className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)]"
      onClick={handleClick}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Main slide content */}
      <AnimatePresence mode="wait">
        <CurrentSlideComponent key={current.id} />
      </AnimatePresence>

      {/* Progress bar with animated glow dot */}
      <div className="pointer-events-none fixed bottom-0 left-0 z-50 h-[5px] w-full bg-white/6">
        <div
          className="relative h-full bg-gradient-to-r from-[var(--accent-cyan)] via-[var(--accent-blue)] to-[var(--accent-violet)] transition-all duration-500 ease-out"
          style={{ width: `${progress}%` }}
        >
          {/* Animated glow dot */}
          <motion.div
            animate={prefersReducedMotion ? {} : { scale: [1, 1.2, 1], opacity: [0.8, 1, 0.8] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute right-0 top-1/2 h-3.5 w-3.5 -translate-y-1/2 translate-x-1/2 rounded-full bg-[var(--accent-cyan)] shadow-[0_0_18px_rgba(101,230,255,0.85)]"
          />
        </div>
      </div>

      {/* Top header bar with section indicators */}
      <div className="pointer-events-none fixed left-0 right-0 top-5 z-50 hidden px-6 lg:block">
        <div className="mx-auto flex max-w-[1420px] items-center justify-between rounded-full border border-white/8 bg-[rgba(8,11,22,0.44)] px-5 py-3 backdrop-blur-md">
          <span className="flex items-center gap-3">
            <span className="rounded-full border border-white/10 bg-gradient-to-r from-[var(--accent-cyan)]/20 to-[var(--accent-blue)]/20 px-3 py-1 text-[0.68rem] font-semibold text-[var(--accent-cyan)]">OpenClaw</span>
            <span className="text-xs uppercase tracking-[0.15em] text-white/60">Technical architecture narrative</span>
          </span>

          {/* Section progress breadcrumbs */}
          <div className="flex items-center gap-4">
            {sectionManifest.map((section, idx) => {
              const isActive = currentSlide >= section.range[0] && currentSlide <= section.range[1];
              return (
                <div key={section.label} className="flex items-center gap-2">
                  <span
                    className={`text-xs font-medium uppercase tracking-[0.12em] transition-colors ${
                      isActive ? 'text-[var(--accent-cyan)]' : 'text-white/40'
                    }`}
                  >
                    {section.label}
                  </span>
                  {idx < sectionManifest.length - 1 && (
                    <div className={`h-1 w-4 rounded-full ${isActive ? 'bg-[var(--accent-cyan)]/40' : 'bg-white/10'}`} />
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Bottom navigation bar */}
      <div className="pointer-events-none fixed bottom-5 left-0 right-0 z-50 hidden px-6 lg:block">
        <div className="mx-auto flex max-w-[1420px] items-center justify-between rounded-full border border-white/8 bg-[rgba(8,11,22,0.46)] px-5 py-3 backdrop-blur-md">
          <div className="flex items-center gap-4">
            {/* Navigation buttons */}
            <div className="flex items-center gap-1">
              <button
                onClick={(e) => { e.stopPropagation(); goToSlide(currentSlide - 1); }}
                disabled={currentSlide === 0}
                className="rounded-lg bg-white/5 p-1.5 text-white/50 transition-all hover:bg-white/10 hover:text-white disabled:opacity-30 disabled:hover:bg-transparent"
                aria-label="Previous slide"
              >
                <ChevronLeft size={16} />
              </button>
              <button
                onClick={(e) => { e.stopPropagation(); goToSlide(currentSlide + 1); }}
                disabled={currentSlide === slideManifest.length - 1}
                className="rounded-lg bg-white/5 p-1.5 text-white/50 transition-all hover:bg-white/10 hover:text-white disabled:opacity-30 disabled:hover:bg-transparent"
                aria-label="Next slide"
              >
                <ChevronRight size={16} />
              </button>
            </div>

            <span className="text-white/30">|</span>

            <span className="flex items-center gap-2 text-xs text-white/52">
              <kbd className="rounded bg-white/10 px-2 py-0.5 font-mono text-[0.65rem]">← / →</kbd>
              <span className="hidden sm:inline">Navigate</span>
            </span>

            <span className="flex items-center gap-2 text-xs text-white/52">
              <kbd className="rounded bg-white/10 px-2 py-0.5 font-mono text-[0.65rem]">O</kbd>
              <span className="hidden sm:inline">Overview</span>
            </span>
          </div>

          <div className="flex items-center gap-4">
            {/* Section indicators */}
            <div className="hidden items-center gap-2 md:flex">
              {sectionManifest.map((section) => {
                const active = section.label === currentSection.label;
                return (
                  <span
                    key={section.label}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      active ? 'w-8 bg-[var(--accent-cyan)]' : 'w-3 bg-white/14'
                    }`}
                  />
                );
              })}
            </div>

            <span className="text-white/30">•</span>

            <button
              onClick={(e) => { e.stopPropagation(); toggleOverview(); }}
              className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.15em] text-[var(--accent-cyan)] transition-colors hover:text-[var(--accent-blue)]"
            >
              <LayoutGrid size={14} />
              <span>{current.label}</span>
            </button>

            <span className="text-white/30">•</span>

            <span className="text-xs tabular-nums text-white/55">
              <span className="font-medium text-white/80">{currentSlide + 1}</span>
              <span className="mx-1">/</span>
              {slideManifest.length}
            </span>
          </div>
        </div>
      </div>

      {/* Keyboard hints toast */}
      <KeyboardHints show={showKeyboardHints} />

      {/* Slide Overview Modal */}
      <AnimatePresence>
        {showOverview && (
          <SlideOverview
            current={currentSlide}
            onSelect={goToSlide}
            onClose={() => setShowOverview(false)}
          />
        )}
      </AnimatePresence>

      {/* Mobile navigation hints */}
      <div className="fixed bottom-20 left-0 right-0 z-40 flex justify-center lg:hidden">
        <div className="rounded-full bg-black/40 px-4 py-2 text-xs text-white/50 backdrop-blur-sm">
          Swipe left/right to navigate
        </div>
      </div>
    </div>
  );
}
