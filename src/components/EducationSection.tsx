import { motion } from 'motion/react';
import { GraduationCap } from 'lucide-react';
import { EDUCATION_ENTRY } from '../data/portfolioData';
import { usePortfolioStore } from '../store/usePortfolioStore';

export function EducationSection() {
  const mode = usePortfolioStore((s) => s.mode);
  const isQa = mode === 'qa';

  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="relative z-10 mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24"
    >
      <div className="flex flex-col justify-between gap-4 border-b border-white/[0.08] pb-6 md:flex-row md:items-end">
        <div>
          <p className="font-mono text-xs text-[#94A3B8]">06. Academic Background</p>
          <h2
            id="education-heading"
            className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-4xl"
          >
            Education
          </h2>
        </div>
        <p className="max-w-md text-sm leading-relaxed text-[#94A3B8]">
          Undergraduate computer and information sciences foundation.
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
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/[0.1] bg-[#0B0D10]">
              <GraduationCap
                className={`h-6 w-6 transition-colors duration-300 ${
                  isQa ? 'text-[#10B981]' : 'text-[#38BDF8]'
                }`}
                aria-hidden="true"
              />
            </div>

            <div>
              <h3 className="font-display text-xl font-bold text-[#F8FAFC]">
                {EDUCATION_ENTRY.institution}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#CBD5E1]">
                {EDUCATION_ENTRY.degree}
              </p>
            </div>
          </div>

          <div className="sm:border-l sm:border-white/[0.08] sm:pl-6 sm:text-right">
            <p className="font-mono text-xs text-[#94A3B8]">CGPA</p>
            <p
              className={`mt-1 font-mono text-2xl font-bold tracking-tight transition-colors duration-300 ${
                isQa ? 'text-[#10B981]' : 'text-[#F8FAFC]'
              }`}
            >
              {EDUCATION_ENTRY.cgpa}
            </p>
          </div>
        </div>
      </motion.article>
    </section>
  );
}
