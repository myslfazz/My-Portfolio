import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, CheckCircle2, Code2, Github, Layers, ShieldCheck } from 'lucide-react';
import {
  PROJECTS,
  PROJECT_FILTERS,
  type ProjectFilter,
} from '../data/portfolioData';
import { usePortfolioStore } from '../store/usePortfolioStore';
import {
  filterProjectsByCategory,
  getProjectCategoryCounts,
} from '../utils/portfolioLogic';

export function ProjectsSection() {
  const mode = usePortfolioStore((s) => s.mode);
  const setSelectedProject = usePortfolioStore((s) => s.setSelectedProject);
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>('All');

  const isQa = mode === 'qa';
  const visibleProjects = filterProjectsByCategory(PROJECTS, activeFilter);
  const counts = getProjectCategoryCounts(PROJECTS);

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative z-10 mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24"
    >
      <div className="flex flex-col justify-between gap-5 border-b border-white/[0.08] pb-6 lg:flex-row lg:items-end">
        <div>
          <p className="font-mono text-xs text-[#94A3B8]">04. Featured Builds</p>
          <h2
            id="projects-heading"
            className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-4xl"
          >
            Projects
          </h2>
          <p className="mt-2 max-w-md text-sm leading-relaxed text-[#94A3B8]">
            {isQa
              ? 'QA VERIFY active — inspect automated verification checks, edge-case coverage, and SQL integrity gates.'
              : 'Filter by engineering focus or inspect any project for architecture notes, QA scenarios, and GitHub source.'}
          </p>
        </div>

        {/* Filter Tabs with sliding layoutId pill */}
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="flex shrink-0 flex-wrap gap-2"
        >
          {PROJECT_FILTERS.map((filter) => {
            const selected = activeFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveFilter(filter)}
                className={`relative inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border px-3.5 py-1.5 text-xs font-medium whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 ${
                  selected
                    ? 'border-transparent text-[#0B0D10] focus-visible:ring-[#38BDF8]'
                    : 'border-white/[0.08] bg-[#14171D] text-[#94A3B8] hover:border-white/20 hover:text-[#F8FAFC] focus-visible:ring-[#38BDF8]'
                }`}
              >
                {selected && (
                  <motion.span
                    layoutId="projects-filter-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className={`absolute inset-0 -z-10 rounded-lg ${
                      isQa ? 'bg-[#10B981]' : 'bg-[#F8FAFC]'
                    }`}
                  />
                )}
                <span>{filter}</span>
                <span
                  className={`font-mono text-[10px] ${
                    selected ? 'text-[#0B0D10]/75' : 'text-[#94A3B8]/80'
                  }`}
                >
                  ({counts[filter]})
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 2x2 Responsive Project Grid */}
      <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
        {visibleProjects.map((project, idx) => (
          <motion.article
            key={project.id}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{
              duration: 0.45,
              delay: idx * 0.06,
              ease: [0.22, 1, 0.36, 1],
            }}
            className={`surface-card group flex flex-col justify-between rounded-2xl p-6 transition-all duration-200 hover:-translate-y-1 ${
              isQa
                ? 'qa-scanline-card hover:border-[#10B981]/45'
                : 'hover:border-[#38BDF8]/35'
            }`}
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-xs text-[#94A3B8]">
                  {project.stack.join(' · ')}
                </span>
                {isQa ? (
                  <span className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-[#10B981]">
                    <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{project.qaBadge}</span>
                  </span>
                ) : (
                  <Code2
                    className="h-4 w-4 text-[#38BDF8]/80 transition-transform duration-200 group-hover:scale-110"
                    aria-hidden="true"
                  />
                )}
              </div>

              <h3 className="mt-3 font-display text-xl font-bold tracking-tight text-[#F8FAFC]">
                {project.title}
              </h3>
              <p className="mt-1 text-xs font-medium text-[#94A3B8]">{project.subtitle}</p>
              <p className="mt-3 text-sm leading-relaxed text-[#CBD5E1]">{project.summary}</p>
            </div>

            <div className="mt-6 border-t border-white/[0.08] pt-4">
              <div className="flex items-center gap-2 font-mono text-xs">
                {isQa ? (
                  <>
                    <CheckCircle2
                      className="h-3.5 w-3.5 shrink-0 text-[#10B981]"
                      aria-hidden="true"
                    />
                    <span className="text-[#10B981]">{project.qaTestLog}</span>
                  </>
                ) : (
                  <>
                    <Layers
                      className="h-3.5 w-3.5 shrink-0 text-[#38BDF8]"
                      aria-hidden="true"
                    />
                    <span className="text-[#94A3B8]">{project.devLayer}</span>
                  </>
                )}
              </div>

              <button
                type="button"
                onClick={() => setSelectedProject(project)}
                className={`mt-4 inline-flex min-h-[42px] w-full items-center justify-between rounded-lg border px-4 py-2 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 ${
                  isQa
                    ? 'border-[#10B981]/35 bg-[#10B981]/10 text-[#10B981] hover:bg-[#10B981]/20 focus-visible:ring-[#10B981]'
                    : 'border-white/[0.1] bg-[#0B0D10]/70 text-[#F8FAFC] hover:border-[#38BDF8]/50 hover:text-[#38BDF8] focus-visible:ring-[#38BDF8]'
                }`}
              >
                <span>
                  {isQa ? 'Inspect QA Validation Scenarios' : 'Inspect Architecture & Tests'}
                </span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </motion.article>
        ))}
      </div>

      <div className="mt-8 flex justify-end">
        <a
          href="https://github.com/myslfazz"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-white/[0.1] bg-[#14171D] px-4 py-2 font-mono text-xs font-medium text-[#CBD5E1] transition-colors hover:border-[#38BDF8]/50 hover:text-[#F8FAFC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
        >
          <Github className="h-4 w-4" aria-hidden="true" />
          <span>View all repositories on github.com/myslfazz</span>
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
