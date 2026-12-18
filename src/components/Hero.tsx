import { motion } from 'motion/react';
import {
  ArrowDownRight,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Users,
} from 'lucide-react';
import { HERO_DATA } from '../data/portfolioData';
import { usePortfolioStore } from '../store/usePortfolioStore';
import { ApLogo } from './ApLogo';

export function Hero() {
  const mode = usePortfolioStore((s) => s.mode);
  const toggleMode = usePortfolioStore((s) => s.toggleMode);
  const isQa = mode === 'qa';

  return (
    <section
      id="about"
      aria-labelledby="hero-heading"
      className="relative z-10 mx-auto max-w-6xl px-4 pb-16 pt-24 sm:px-6 lg:px-8 lg:pb-24 lg:pt-28"
    >
      <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
        {/* Left Column: Identity, Circular AP Emblem, Social Reach & Primary CTA */}
        <div className="flex flex-col justify-center lg:col-span-6">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="flex items-center gap-4"
          >
            <button
              type="button"
              onClick={toggleMode}
              data-testid="hero-ap-logo"
              aria-label="Interactive AP Monogram — Click to toggle Dev Build or QA Verify mode"
              className="rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B0D10]"
            >
              <ApLogo size={88} mode={mode} interactive sphere3d />
            </button>

            <div className="flex min-w-0 flex-col">
              <h1
                id="hero-heading"
                className="font-display text-2xl font-bold tracking-tight text-[#F8FAFC] whitespace-nowrap sm:text-3xl lg:text-[2.25rem] xl:text-[2.6rem] leading-tight"
              >
                {HERO_DATA.name}
              </h1>
              <p
                className={`mt-1 font-mono text-sm font-medium transition-colors duration-300 ${
                  isQa ? 'text-[#10B981]' : 'text-[#38BDF8]'
                }`}
              >
                {HERO_DATA.handle}
              </p>
              <p className="mt-1 inline-flex items-center gap-1.5 font-mono text-xs text-[#94A3B8]">
                <MapPin
                  className={`h-3.5 w-3.5 shrink-0 transition-colors duration-300 ${
                    isQa ? 'text-[#10B981]' : 'text-[#38BDF8]'
                  }`}
                  aria-hidden="true"
                />
                <span>{HERO_DATA.location}</span>
              </p>
            </div>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className={`mt-6 font-display text-lg font-medium leading-snug sm:text-xl [text-wrap:balance] transition-colors duration-300 ${
              isQa ? 'text-[#10B981]' : 'text-[#38BDF8]'
            }`}
          >
            {HERO_DATA.headline}
          </motion.p>

          {/* 5K+ Social Reach Highlight */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 border-y border-white/[0.08] py-4"
          >
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
              <Users
                className={`h-4 w-4 shrink-0 transition-colors duration-300 ${
                  isQa ? 'text-[#10B981]' : 'text-[#38BDF8]'
                }`}
                aria-hidden="true"
              />
              <span className="font-display text-sm font-semibold text-[#F8FAFC]">
                {HERO_DATA.socialReachHeadline}
              </span>
            </div>
            <p className="mt-1 font-mono text-xs text-[#94A3B8]">
              {HERO_DATA.socialPlatformsText}
            </p>
          </motion.div>

          {/* Primary CTA + Quick Profile Links */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="mt-7 flex flex-wrap items-center gap-3"
          >
            <a
              href="#projects"
              className={`inline-flex min-h-[44px] items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold whitespace-nowrap transition-all duration-200 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 ${
                isQa
                  ? 'bg-[#10B981] text-[#0B0D10] hover:bg-[#34D399] focus-visible:ring-[#10B981]'
                  : 'bg-[#F8FAFC] text-[#0B0D10] hover:bg-[#E2E8F0] focus-visible:ring-[#38BDF8]'
              }`}
            >
              <span>Explore Projects</span>
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href={HERO_DATA.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-white/[0.12] bg-[#14171D] px-4 py-2.5 text-sm font-medium text-[#F8FAFC] whitespace-nowrap transition-colors hover:border-white/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
            >
              <Linkedin className="h-4 w-4" aria-hidden="true" />
              <span>LinkedIn</span>
            </a>

            <a
              href={HERO_DATA.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-white/[0.12] bg-[#14171D] px-4 py-2.5 text-sm font-medium text-[#F8FAFC] whitespace-nowrap transition-colors hover:border-white/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
              <span>GitHub</span>
            </a>
          </motion.div>
        </div>

        {/* Right Column: LinkedIn-Style About Card */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6"
        >
          <article
            aria-label="About Azmath Pasha"
            className={`surface-card flex h-full flex-col justify-between rounded-2xl p-6 sm:p-8 transition-colors duration-300 ${
              isQa ? 'qa-scanline-card' : ''
            }`}
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-display text-lg font-semibold text-[#F8FAFC]">
                  About
                </h2>
                <span
                  className={`font-mono text-xs font-medium transition-colors duration-300 ${
                    isQa ? 'text-[#10B981]' : 'text-[#38BDF8]'
                  }`}
                >
                  {isQa ? 'QA VERIFY' : 'DEV BUILD'}
                </span>
              </div>

              {/* Visually highlighted lead line */}
              <p
                className={`mt-4 rounded-xl border px-4 py-3.5 font-display text-base font-semibold leading-snug sm:text-[1.0625rem] transition-colors duration-300 ${
                  isQa
                    ? 'border-[#10B981]/30 bg-[#10B981]/10 text-[#ECFDF5]'
                    : 'border-[#38BDF8]/30 bg-[#38BDF8]/10 text-[#F0F9FF]'
                }`}
              >
                {HERO_DATA.about.leadLine}
              </p>

              {/* Main summary */}
              <p className="mt-5 text-sm leading-relaxed text-[#CBD5E1] sm:text-[15px]">
                {HERO_DATA.about.body}
              </p>

              {/* Core Skills & Availability lines */}
              <div className="mt-5 space-y-3.5 border-t border-white/[0.08] pt-5 text-sm leading-relaxed text-[#CBD5E1]">
                <p>{HERO_DATA.about.coreSkills}</p>
                <p className="text-[#94A3B8]">{HERO_DATA.about.availability}</p>
              </div>
            </div>

            {/* Direct Contact Line */}
            <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-white/[0.08] pt-4 font-mono text-xs text-[#94A3B8]">
              <span className="inline-flex items-center gap-1.5">
                <span className="text-[#CBD5E1]">Contact:</span>
                <a
                  href={`mailto:${HERO_DATA.about.email}`}
                  className={`inline-flex items-center gap-1.5 transition-colors hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] rounded ${
                    isQa ? 'text-[#10B981]' : 'text-[#38BDF8]'
                  }`}
                >
                  <Mail className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{HERO_DATA.about.email}</span>
                </a>
              </span>
              <span aria-hidden="true" className="hidden sm:inline text-white/25">
                |
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="text-[#CBD5E1]">GitHub:</span>
                <a
                  href={HERO_DATA.about.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#F8FAFC] transition-colors hover:text-[#38BDF8] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] rounded"
                >
                  {HERO_DATA.about.githubUrl}
                </a>
              </span>
            </div>
          </article>
        </motion.div>
      </div>
    </section>
  );
}
