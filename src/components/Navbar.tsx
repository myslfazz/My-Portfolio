import { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'motion/react';
import { Check, Code2, Menu, X } from 'lucide-react';
import { NAV_ITEMS } from '../data/portfolioData';
import { usePortfolioStore } from '../store/usePortfolioStore';
import { ApLogo } from './ApLogo';

export function Navbar() {
  const mode = usePortfolioStore((s) => s.mode);
  const setMode = usePortfolioStore((s) => s.setMode);
  const toggleMode = usePortfolioStore((s) => s.toggleMode);
  const activeSection = usePortfolioStore((s) => s.activeSection);

  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const isQa = mode === 'qa';

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-white/[0.08] bg-[#0B0D10]/95">
      {/* Slim top scroll-progress indicator */}
      <motion.div
        style={{ scaleX }}
        aria-hidden="true"
        className={`h-[2px] w-full origin-left transition-colors duration-300 ${
          isQa ? 'bg-[#10B981]' : 'bg-[#38BDF8]'
        }`}
      />

      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Circular AP Emblem & Brand Link */}
        <div className="flex shrink-0 items-center gap-2.5">
          <button
            type="button"
            onClick={toggleMode}
            data-testid="navbar-ap-logo"
            aria-label="AP Monogram — Pulse and toggle Dev Build or QA Verify mode"
            className="rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B0D10]"
          >
            <ApLogo size={38} mode={mode} interactive />
          </button>
          <a
            href="#about"
            className="hidden sm:inline font-display text-sm font-semibold tracking-tight text-[#F8FAFC] whitespace-nowrap transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] rounded"
          >
            Azmath Pasha
          </a>
        </div>

        {/* Zone 2: Clean single-line 8-link navigation */}
        <nav aria-label="Primary navigation" className="hidden xl:flex items-center gap-5">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                className={`relative py-1 text-[13px] font-medium whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] rounded ${
                  isActive ? 'text-[#F8FAFC]' : 'text-[#94A3B8] hover:text-[#F8FAFC]'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-underline"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    className={`absolute inset-x-0 -bottom-1 h-[2px] rounded-full ${
                      isQa ? 'bg-[#10B981]' : 'bg-[#38BDF8]'
                    }`}
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Compact DEV BUILD | QA VERIFY Switcher + Mobile Menu Toggle */}
        <div className="flex shrink-0 items-center gap-2">
          <div
            role="group"
            aria-label="Portfolio inspection mode"
            className="relative inline-flex items-center rounded-full border border-white/[0.1] bg-[#14171D] p-1"
          >
            <button
              type="button"
              onClick={() => setMode('dev')}
              aria-pressed={!isQa}
              className={`relative z-10 inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 font-mono text-[11px] font-medium tracking-wide whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] ${
                !isQa ? 'text-[#0B0D10]' : 'text-[#94A3B8] hover:text-[#F8FAFC]'
              }`}
            >
              {!isQa && (
                <motion.span
                  layoutId="mode-toggle-pill"
                  transition={{ type: 'spring', stiffness: 450, damping: 34 }}
                  className="absolute inset-0 -z-10 rounded-full bg-[#38BDF8]"
                />
              )}
              <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>DEV BUILD</span>
            </button>

            <button
              type="button"
              onClick={() => setMode('qa')}
              aria-pressed={isQa}
              className={`relative z-10 inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 font-mono text-[11px] font-medium tracking-wide whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981] ${
                isQa ? 'text-[#0B0D10]' : 'text-[#94A3B8] hover:text-[#F8FAFC]'
              }`}
            >
              {isQa && (
                <motion.span
                  layoutId="mode-toggle-pill"
                  transition={{ type: 'spring', stiffness: 450, damping: 34 }}
                  className="absolute inset-0 -z-10 rounded-full bg-[#10B981]"
                />
              )}
              <Check className="h-3.5 w-3.5 stroke-[2.5]" aria-hidden="true" />
              <span>QA VERIFY</span>
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/[0.1] bg-[#14171D] text-[#F8FAFC] transition-colors hover:border-white/20 xl:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Responsive Mobile/Tablet Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            id="mobile-nav-drawer"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="border-t border-white/[0.08] bg-[#0B0D10] px-4 py-4 xl:hidden"
          >
            <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-4">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`flex min-h-[44px] items-center justify-between rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                      isActive
                        ? isQa
                          ? 'bg-[#10B981]/12 text-[#10B981]'
                          : 'bg-[#38BDF8]/12 text-[#38BDF8]'
                        : 'text-[#94A3B8] hover:bg-white/[0.04] hover:text-[#F8FAFC]'
                    }`}
                  >
                    <span>{item.label}</span>
                  </a>
                );
              })}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
