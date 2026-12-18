import { motion } from 'motion/react';
import { Award } from 'lucide-react';
import { CERTIFICATIONS } from '../data/portfolioData';
import { usePortfolioStore } from '../store/usePortfolioStore';

export function CertificationsSection() {
  const mode = usePortfolioStore((s) => s.mode);
  const isQa = mode === 'qa';

  return (
    <section
      id="certifications"
      aria-labelledby="certifications-heading"
      className="relative z-10 mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24"
    >
      <div className="flex flex-col justify-between gap-4 border-b border-white/[0.08] pb-6 md:flex-row md:items-end">
        <div>
          <p className="font-mono text-xs text-[#94A3B8]">05. Credentials</p>
          <h2
            id="certifications-heading"
            className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-4xl"
          >
            Certifications
          </h2>
        </div>
        <p className="max-w-md text-sm leading-relaxed text-[#94A3B8]">
          Continuous verification across cloud architecture, machine learning, generative AI workflows, and Java Full Stack &amp; QA tracks.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
        {CERTIFICATIONS.map((cert, idx) => (
          <motion.article
            key={cert.id}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{
              duration: 0.45,
              delay: idx * 0.06,
              ease: [0.22, 1, 0.36, 1],
            }}
            className={`surface-card flex flex-col justify-between rounded-2xl p-6 transition-all duration-200 hover:-translate-y-1 ${
              isQa
                ? 'qa-scanline-card hover:border-[#10B981]/45'
                : 'hover:border-[#38BDF8]/35'
            }`}
          >
            <div>
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2 font-mono text-xs text-[#94A3B8]">
                  <Award
                    className={`h-4 w-4 shrink-0 transition-colors duration-300 ${
                      isQa ? 'text-[#10B981]' : 'text-[#38BDF8]'
                    }`}
                    aria-hidden="true"
                  />
                  <span>{cert.issuer}</span>
                </div>
                <span className="font-mono text-xs text-[#94A3B8]">{cert.date}</span>
              </div>

              <h3 className="mt-3 font-display text-lg font-semibold leading-snug text-[#F8FAFC]">
                {cert.title}
              </h3>
            </div>

            <p className="mt-4 border-t border-white/[0.06] pt-4 text-xs leading-relaxed text-[#94A3B8]">
              {cert.focus}
            </p>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
