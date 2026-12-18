import { motion } from 'motion/react';
import { CheckCircle2, Diamond } from 'lucide-react';
import { EXPERIENCE_GROUP } from '../data/portfolioData';
import { usePortfolioStore } from '../store/usePortfolioStore';

/**
 * Clean geometric 'Q' / QSpiders badge icon for the LinkedIn-grouped company header.
 */
function QSpidersBadge() {
  return (
    <div
      aria-hidden="true"
      className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white shadow-xs"
    >
      <svg
        width="32"
        height="32"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <circle cx="17" cy="17" r="10.5" stroke="#F97316" strokeWidth="3.2" />
        <path
          d="M21 21L27.5 27.5"
          stroke="#111827"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        <circle cx="17" cy="17" r="3.4" fill="#111827" />
      </svg>
    </div>
  );
}

export function ExperienceSection() {
  const mode = usePortfolioStore((s) => s.mode);
  const isQa = mode === 'qa';

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="relative z-10 mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24"
    >
      <div className="flex flex-col justify-between gap-4 border-b border-white/[0.08] pb-6 md:flex-row md:items-end">
        <div>
          <p className="font-mono text-xs text-[#94A3B8]">02. Experience</p>
          <h2
            id="experience-heading"
            className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-4xl"
          >
            Experience
          </h2>
        </div>
        <p className="max-w-md text-sm leading-relaxed text-[#94A3B8]">
          {isQa
            ? 'QA VERIFY active — progressive internship track spanning full-stack Java builds and QA test automation.'
            : 'Structured full-stack Java development and QA & test automation internship in Bengaluru.'}
        </p>
      </div>

      {/* LinkedIn-Style Grouped Company Card on Crisp Light Elevated Surface */}
      <motion.article
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
        data-testid="experience-card"
        className={`mt-10 rounded-2xl border bg-[#FFFFFF] p-6 text-[#111827] shadow-[0_24px_48px_-24px_rgba(0,0,0,0.7)] sm:p-8 transition-colors duration-300 ${
          isQa ? 'border-[#10B981]/50' : 'border-slate-200/90'
        }`}
      >
        {/* Company Header */}
        <div className="flex items-start gap-4">
          <QSpidersBadge />
          <div className="min-w-0 flex-1">
            <h3 className="font-display text-lg font-bold leading-snug text-[#111827] sm:text-xl">
              {EXPERIENCE_GROUP.company}
            </h3>
            <p className="mt-0.5 text-sm font-medium text-[#111827]">
              {EXPERIENCE_GROUP.employmentMeta}
            </p>
            <p className="mt-0.5 text-sm text-[#4B5563]">
              {EXPERIENCE_GROUP.locationMeta}
            </p>
          </div>
        </div>

        {/* Linked Roles with Vertical Timeline Connector */}
        <ol className="mt-6 space-y-0">
          {EXPERIENCE_GROUP.roles.map((role, index) => {
            const isLast = index === EXPERIENCE_GROUP.roles.length - 1;
            return (
              <li
                key={role.id}
                className="relative flex gap-4 pb-6 last:pb-0"
              >
                {/* Left Timeline Column aligned cleanly under the 48px company badge */}
                <div className="relative flex w-12 shrink-0 flex-col items-center">
                  {/* Connector Dot */}
                  <span
                    aria-hidden="true"
                    className={`relative z-10 mt-1.5 h-2.5 w-2.5 rounded-full transition-colors duration-300 ${
                      isQa ? 'bg-[#059669]' : 'bg-[#64748B]'
                    }`}
                  />
                  {/* Vertical Rail linking Role 1 to Role 2 */}
                  {!isLast && (
                    <span
                      aria-hidden="true"
                      className="mt-1.5 w-[2px] flex-1 bg-slate-300"
                    />
                  )}
                </div>

                {/* Role Content */}
                <div className="min-w-0 flex-1 pb-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h4 className="font-display text-base font-bold text-[#111827] sm:text-[1.0625rem]">
                      {role.title}
                    </h4>
                    {isQa && (
                      <span className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-[#059669]">
                        <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{role.qaTag}</span>
                      </span>
                    )}
                  </div>

                  <p className="mt-0.5 font-mono text-xs text-[#4B5563] sm:text-[13px]">
                    {role.duration}
                  </p>

                  <div className="mt-2.5 flex items-center gap-2 text-sm font-medium text-[#1F2937]">
                    <Diamond
                      className="h-3.5 w-3.5 shrink-0 text-[#4B5563]"
                      aria-hidden="true"
                    />
                    <span>{role.skillsSummary}</span>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </motion.article>
    </section>
  );
}
