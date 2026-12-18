import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2, Code2, ExternalLink, ShieldCheck, X } from 'lucide-react';
import type { PortfolioMode, ProjectItem } from '../data/portfolioData';

interface ProjectDetailModalProps {
  project: ProjectItem | null;
  mode: PortfolioMode;
  onClose: () => void;
}

export function ProjectDetailModal({ project, mode, onClose }: ProjectDetailModalProps) {
  const isQa = mode === 'qa';

  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (typeof document === 'undefined') return null;

  return createPortal(
    <AnimatePresence>
      {project && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#0B0D10]/85"
            aria-hidden="true"
          />

          {/* Modal Panel */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex max-h-[88vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-white/[0.12] bg-[#14171D] shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-white/[0.08] px-6 py-5">
              <div>
                <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-[#94A3B8]">
                  <span>{project.stack.join(' · ')}</span>
                  <span aria-hidden="true">/</span>
                  <span className="text-[#10B981]">{project.qaBadge}</span>
                </div>
                <h3
                  id="project-modal-title"
                  className="mt-2 font-display text-2xl font-bold tracking-tight text-[#F8FAFC]"
                >
                  {project.title}
                </h3>
                <p className="mt-1 text-sm text-[#94A3B8]">{project.subtitle}</p>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/[0.1] bg-[#0B0D10] text-[#94A3B8] transition-colors hover:border-white/25 hover:text-[#F8FAFC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="overflow-y-auto px-6 py-6 space-y-6">
              <p className="text-sm leading-relaxed text-[#CBD5E1]">{project.summary}</p>

              {/* Validation Metrics Row */}
              <div className="grid grid-cols-3 gap-3 rounded-xl border border-white/[0.08] bg-[#0B0D10]/70 p-4">
                {project.validationMetrics.map((metric) => (
                  <div key={metric.label}>
                    <span className="block text-[11px] text-[#94A3B8]">{metric.label}</span>
                    <span
                      className={`mt-1 block font-mono text-xs font-semibold sm:text-sm ${
                        isQa ? 'text-[#10B981]' : 'text-[#F8FAFC]'
                      }`}
                    >
                      {metric.value}
                    </span>
                  </div>
                ))}
              </div>

              {/* Architecture Notes */}
              <div>
                <div className="flex items-center gap-2">
                  <Code2 className="h-4 w-4 text-[#38BDF8]" aria-hidden="true" />
                  <h4 className="font-display text-sm font-semibold text-[#F8FAFC]">
                    Architecture Notes
                  </h4>
                </div>
                <ul className="mt-3 space-y-2.5">
                  {project.architectureNotes.map((note) => (
                    <li
                      key={note}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-[#94A3B8]"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#38BDF8]"
                      />
                      <span>{note}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Key Test & Validation Scenarios */}
              <div className="border-t border-white/[0.08] pt-5">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 text-[#10B981]" aria-hidden="true" />
                  <h4 className="font-display text-sm font-semibold text-[#F8FAFC]">
                    Key Test &amp; Validation Scenarios
                  </h4>
                </div>
                <ul className="mt-3 space-y-2.5">
                  {project.testScenarios.map((scenario) => (
                    <li
                      key={scenario}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-[#CBD5E1]"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#10B981]"
                        aria-hidden="true"
                      />
                      <span>{scenario}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Footer */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] bg-[#0B0D10]/60 px-6 py-4">
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex min-h-[42px] items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 ${
                  isQa
                    ? 'bg-[#10B981] text-[#0B0D10] hover:bg-[#34D399] focus-visible:ring-[#10B981]'
                    : 'bg-[#F8FAFC] text-[#0B0D10] hover:bg-[#E2E8F0] focus-visible:ring-[#38BDF8]'
                }`}
              >
                <span>View on GitHub</span>
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={onClose}
                className="inline-flex min-h-[42px] items-center rounded-lg border border-white/[0.12] px-4 py-2 text-sm font-medium text-[#CBD5E1] transition-colors hover:border-white/25 hover:text-[#F8FAFC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
              >
                Close
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body
  );
}
