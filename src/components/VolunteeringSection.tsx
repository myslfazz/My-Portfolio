import { motion } from 'motion/react';
import { VOLUNTEERING_ENTRY } from '../data/portfolioData';
import { usePortfolioStore } from '../store/usePortfolioStore';

/**
 * Clean Google Developers Group geometric diamond/bracket emblem.
 */
function GdgEmblem() {
  return (
    <div
      aria-hidden="true"
      className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/[0.1] bg-[#0B0D10]"
    >
      <svg
        width="30"
        height="30"
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Left blue/red developer bracket */}
        <path
          d="M12.5 8.5L5.5 16L12.5 23.5"
          stroke="#4285F4"
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M9 12.25L5.5 16"
          stroke="#EA4335"
          strokeWidth="2.8"
          strokeLinecap="round"
        />
        {/* Right green/yellow developer bracket */}
        <path
          d="M19.5 8.5L26.5 16L19.5 23.5"
          stroke="#34A853"
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M23 19.75L26.5 16"
          stroke="#FBBC05"
          strokeWidth="2.8"
          strokeLinecap="round"
        />
        {/* Central diamond */}
        <path d="M16 12.5L19.2 16L16 19.5L12.8 16L16 12.5Z" fill="#F8FAFC" />
      </svg>
    </div>
  );
}

export function VolunteeringSection() {
  const mode = usePortfolioStore((s) => s.mode);
  const isQa = mode === 'qa';

  return (
    <section
      id="volunteering"
      aria-labelledby="volunteering-heading"
      className="relative z-10 mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24"
    >
      <div className="flex flex-col justify-between gap-4 border-b border-white/[0.08] pb-6 md:flex-row md:items-end">
        <div>
          <p className="font-mono text-xs text-[#94A3B8]">03. Community</p>
          <h2
            id="volunteering-heading"
            className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-4xl"
          >
            Volunteering
          </h2>
        </div>
        <p className="max-w-md text-sm leading-relaxed text-[#94A3B8]">
          Active developer community coordination and event operations in Bengaluru.
        </p>
      </div>

      <motion.article
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className={`surface-card mt-10 rounded-2xl p-6 sm:p-8 transition-all duration-200 hover:-translate-y-0.5 ${
          isQa
            ? 'qa-scanline-card hover:border-[#10B981]/45'
            : 'hover:border-[#38BDF8]/35'
        }`}
      >
        <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
          <GdgEmblem />

          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <h3 className="font-display text-xl font-bold text-[#F8FAFC]">
                {VOLUNTEERING_ENTRY.role}
              </h3>
              <span
                className={`font-mono text-xs font-medium transition-colors duration-300 ${
                  isQa ? 'text-[#10B981]' : 'text-[#38BDF8]'
                }`}
              >
                {VOLUNTEERING_ENTRY.cause}
              </span>
            </div>

            <p className="mt-1 text-sm font-medium text-[#CBD5E1]">
              {VOLUNTEERING_ENTRY.organization}
            </p>

            <p className="mt-1 font-mono text-xs text-[#94A3B8]">
              {VOLUNTEERING_ENTRY.duration}
            </p>

            <p className="mt-4 border-t border-white/[0.07] pt-4 text-sm leading-relaxed text-[#CBD5E1]">
              {VOLUNTEERING_ENTRY.description}
            </p>
          </div>
        </div>
      </motion.article>
    </section>
  );
}
