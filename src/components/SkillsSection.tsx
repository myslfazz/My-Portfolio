import { motion } from 'motion/react';
import { SKILLS_LIST, type SkillBadgeItem } from '../data/portfolioData';
import { usePortfolioStore } from '../store/usePortfolioStore';
import { getSkillMarqueeRows } from '../utils/portfolioLogic';

/**
 * Crisp domain-authentic SVG brand/tech icon for each of the 24 flowing skills.
 */
function SkillIcon({ id, color }: { id: string; color: string }) {
  const common = {
    width: 22,
    height: 22,
    viewBox: '0 0 24 24',
    fill: 'none',
    'aria-hidden': true as const,
    className: 'shrink-0',
  };

  switch (id) {
    case 'java':
      return (
        <svg {...common}>
          <path
            d="M7 15.5c0 1.4 2.2 2.5 5 2.5s5-1.1 5-2.5V10H7v5.5Z"
            stroke={color}
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <path
            d="M17 11.2h1.6a1.9 1.9 0 0 1 0 3.8H17"
            stroke={color}
            strokeWidth="1.7"
            strokeLinecap="round"
          />
          <path
            d="M9.5 7.5c0-1 .8-1.4.8-2.4M12.5 7.5c0-1 .8-1.4.8-2.4M6 20.5h12"
            stroke={color}
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'python':
      return (
        <svg {...common}>
          <path
            d="M12 4c-3 0-3 1.4-3 2.8V9h6v1H7.5C5.6 10 4.5 11.3 4.5 13.5S5.6 17 7.5 17H9v-2c0-1.5 1.2-2.5 2.8-2.5h4.2c1.2 0 2-.9 2-2V6.8C18 5.2 16.5 4 12 4Z"
            stroke={color}
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M12 20c3 0 3-1.4 3-2.8V15H9v-1h7.5c1.9 0 3-1.3 3-3.5S18.4 7 16.5 7H15"
            stroke="#FACC15"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="10.2" cy="6.6" r="0.8" fill={color} />
          <circle cx="13.8" cy="17.4" r="0.8" fill="#FACC15" />
        </svg>
      );
    case 'sql':
    case 'mysql':
    case 'dbms':
      return (
        <svg {...common}>
          <ellipse cx="12" cy="6.5" rx="7" ry="2.8" stroke={color} strokeWidth="1.7" />
          <path
            d="M5 6.5v11c0 1.55 3.13 2.8 7 2.8s7-1.25 7-2.8v-11"
            stroke={color}
            strokeWidth="1.7"
          />
          <path
            d="M5 12c0 1.55 3.13 2.8 7 2.8s7-1.25 7-2.8"
            stroke={color}
            strokeWidth="1.5"
            strokeOpacity="0.8"
          />
        </svg>
      );
    case 'jdbc':
      return (
        <svg {...common}>
          <rect x="3.5" y="7" width="6.5" height="10" rx="2" stroke={color} strokeWidth="1.7" />
          <rect x="14" y="7" width="6.5" height="10" rx="2" stroke={color} strokeWidth="1.7" />
          <path d="M10 10h4M10 14h4" stroke={color} strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      );
    case 'servlets':
    case 'jsp':
      return (
        <svg {...common}>
          <rect x="4" y="4.5" width="16" height="6" rx="1.5" stroke={color} strokeWidth="1.7" />
          <rect x="4" y="13.5" width="16" height="6" rx="1.5" stroke={color} strokeWidth="1.7" />
          <circle cx="7.5" cy="7.5" r="0.9" fill={color} />
          <circle cx="7.5" cy="16.5" r="0.9" fill={color} />
          <path d="M11 7.5h5.5M11 16.5h5.5" stroke={color} strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case 'rest-apis':
    case 'api-testing':
      return (
        <svg {...common}>
          <path
            d="M7 8l-3.5 4L7 16M17 8l3.5 4L17 16"
            stroke={color}
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M13.8 6.5l-3.6 11" stroke={color} strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      );
    case 'html5':
      return (
        <svg {...common}>
          <path
            d="M5 4h14l-1.3 13.6L12 20l-5.7-2.4L5 4Z"
            stroke={color}
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <path
            d="M15.2 8.2H8.9l.3 3.4h5.7l-.5 4.2-2.4.8-2.4-.8-.2-1.8"
            stroke={color}
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'css3':
      return (
        <svg {...common}>
          <path
            d="M5 4h14l-1.3 13.6L12 20l-5.7-2.4L5 4Z"
            stroke={color}
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <path
            d="M8.5 8.2h7l-.4 3.6h-5.2m5.2 0-.5 4-2.6.8-2.6-.8-.2-1.6"
            stroke={color}
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'javascript':
      return (
        <svg {...common}>
          <rect x="4" y="4" width="16" height="16" rx="2.5" stroke={color} strokeWidth="1.7" />
          <path
            d="M10.5 9.5v5.3c0 1.2-.6 1.7-1.6 1.7-.7 0-1.2-.3-1.5-.8M16.4 10.6c-.3-.6-.9-1-1.7-1-1 0-1.7.5-1.7 1.3 0 .8.6 1.1 1.6 1.5l.6.2c1.1.4 1.7.9 1.7 1.9 0 1.2-1 2-2.4 2-1.2 0-2-.5-2.4-1.4"
            stroke={color}
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'bootstrap':
      return (
        <svg {...common}>
          <rect x="4" y="4" width="16" height="16" rx="3.5" stroke={color} strokeWidth="1.7" />
          <path
            d="M9.5 8h3.2c1.3 0 2.1.7 2.1 1.8 0 .9-.6 1.6-1.4 1.8 1 .2 1.7.9 1.7 2 0 1.3-1 2.2-2.5 2.2H9.5V8Z"
            stroke={color}
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path d="M9.5 11.7h3" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case 'selenium':
      return (
        <svg {...common}>
          <rect x="4" y="4" width="16" height="16" rx="3" stroke={color} strokeWidth="1.7" />
          <path
            d="M8.5 12.2l2.3 2.3 5-5.2"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'manual-testing':
      return (
        <svg {...common}>
          <rect x="5" y="4.5" width="14" height="15.5" rx="2" stroke={color} strokeWidth="1.7" />
          <path d="M9 4.5V3.5h6v1" stroke={color} strokeWidth="1.7" strokeLinecap="round" />
          <path
            d="M8.5 11l1.5 1.5 3-3M8.5 15.5h7"
            stroke={color}
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'test-automation':
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="3.2" stroke={color} strokeWidth="1.7" />
          <path
            d="M12 4.5v2M12 17.5v2M4.5 12h2M17.5 12h2M6.7 6.7l1.4 1.4M15.9 15.9l1.4 1.4M17.3 6.7l-1.4 1.4M8.1 15.9l-1.4 1.4"
            stroke={color}
            strokeWidth="1.7"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'oop':
      return (
        <svg {...common}>
          <path
            d="M12 4l7 4v8l-7 4-7-4V8l7-4Z"
            stroke={color}
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <path d="M12 12l7-4M12 12v8M12 12L5 8" stroke={color} strokeWidth="1.5" />
        </svg>
      );
    case 'data-structures':
      return (
        <svg {...common}>
          <circle cx="12" cy="6" r="2.2" stroke={color} strokeWidth="1.7" />
          <circle cx="6.5" cy="17.5" r="2.2" stroke={color} strokeWidth="1.7" />
          <circle cx="17.5" cy="17.5" r="2.2" stroke={color} strokeWidth="1.7" />
          <path d="M10.7 7.8L7.6 15.4M13.3 7.8l3.1 7.6" stroke={color} strokeWidth="1.6" />
        </svg>
      );
    case 'git':
      return (
        <svg {...common}>
          <circle cx="7" cy="6.5" r="2" stroke={color} strokeWidth="1.7" />
          <circle cx="7" cy="17.5" r="2" stroke={color} strokeWidth="1.7" />
          <circle cx="17" cy="10.5" r="2" stroke={color} strokeWidth="1.7" />
          <path
            d="M7 8.5v7M7 15.5c0-3 10-1.8 10-3"
            stroke={color}
            strokeWidth="1.7"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'github':
      return (
        <svg {...common}>
          <path
            d="M9 18.5c-3.5 1.1-3.5-1.8-5-2.2m10 3.7v-2.8c0-.9-.3-1.6-.9-2 2.8-.3 5.4-1.4 5.4-5.9 0-1.2-.4-2.3-1.2-3.1.1-.3.5-1.6-.1-3.2 0 0-1-.3-3.2 1.2a11 11 0 0 0-5.8 0C6 2.7 5 3 5 3c-.6 1.6-.2 2.9-.1 3.2-.8.8-1.2 1.9-1.2 3.1 0 4.5 2.6 5.6 5.4 5.9-.5.4-.9 1.1-.9 2V20"
            stroke={color}
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'vs-code':
      return (
        <svg {...common}>
          <path
            d="M16.5 4.5L20 6.2v11.6l-3.5 1.7-9.2-8.2L4.5 13.5 3.5 12l3.8-3.3 9.2-4.2Z"
            stroke={color}
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path d="M16.5 4.5v15" stroke={color} strokeWidth="1.5" />
        </svg>
      );
    case 'aws':
      return (
        <svg {...common}>
          <path
            d="M7.5 14.5h9.2a3.3 3.3 0 0 0 .5-6.56A4.8 4.8 0 0 0 8 7.5a3.5 3.5 0 0 0-.5 7Z"
            stroke={color}
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <path
            d="M5.5 18c2.8 1.8 10.2 1.8 13 0M16.6 17.5l2 .3-.5 2"
            stroke={color}
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    default:
      // AI-Assisted Dev & QA
      return (
        <svg {...common}>
          <path
            d="M12 3.8l1.9 5.3 5.3 1.9-5.3 1.9L12 18.2l-1.9-5.3-5.3-1.9 5.3-1.9L12 3.8Z"
            stroke={color}
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <circle cx="18.2" cy="17.8" r="1.4" fill={color} />
        </svg>
      );
  }
}

function SkillTile({
  skill,
  isQa,
}: {
  skill: SkillBadgeItem;
  isQa: boolean;
}) {
  return (
    <div
      className={`group flex shrink-0 items-center gap-3 rounded-xl border bg-[#14171D]/95 px-4 py-3 transition-all duration-200 hover:-translate-y-0.5 ${
        isQa
          ? 'border-[#10B981]/25 hover:border-[#10B981]/60'
          : 'border-white/[0.08] hover:border-[#38BDF8]/50'
      }`}
    >
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#0B0D10] ring-1 ring-white/[0.07]">
        <SkillIcon id={skill.id} color={isQa ? '#10B981' : skill.accentColor} />
      </span>
      <div className="whitespace-nowrap">
        <p className="font-display text-sm font-semibold text-[#F8FAFC]">
          {skill.label}
        </p>
        <p
          className={`font-mono text-[11px] transition-colors duration-300 ${
            isQa ? 'text-[#10B981]' : 'text-[#94A3B8]'
          }`}
        >
          {isQa ? skill.qaTag : skill.category}
        </p>
      </div>
    </div>
  );
}

export function SkillsSection() {
  const mode = usePortfolioStore((s) => s.mode);
  const isQa = mode === 'qa';
  const rows = getSkillMarqueeRows(SKILLS_LIST, 3);
  const trackClasses = [
    'skill-marquee-track-left',
    'skill-marquee-track-right',
    'skill-marquee-track-slow',
  ];

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="relative z-10 mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24"
    >
      <div className="flex flex-col justify-between gap-4 border-b border-white/[0.08] pb-6 md:flex-row md:items-end">
        <div>
          <p className="font-mono text-xs text-[#94A3B8]">01. Technical Stack</p>
          <h2
            id="skills-heading"
            className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-4xl"
          >
            Skills &amp; Engineering Toolkit
          </h2>
        </div>
        <p className="max-w-md text-sm leading-relaxed text-[#94A3B8]">
          {isQa
            ? 'QA VERIFY active — hover any stream to pause and inspect verification readiness across all 24 skills.'
            : 'Core Java full-stack engineering paired with manual & automated QA testing. Hover any stream to pause.'}
        </p>
      </div>

      {/* Continuous Flowing Marquee Streams (3 alternating rows, hover-to-pause) */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        data-testid="skills-marquee"
        className="relative mt-10 space-y-4 overflow-hidden py-1"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-[#0B0D10] to-transparent sm:w-16"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-[#0B0D10] to-transparent sm:w-16"
        />
        {rows.map((rowItems, rowIndex) => (
          <div
            key={`skill-row-${rowIndex}`}
            className="skill-marquee-row overflow-hidden"
          >
            <div className={trackClasses[rowIndex % trackClasses.length]}>
              {/* Primary accessible set */}
              <div className="flex shrink-0 items-center gap-3.5 pr-3.5">
                {rowItems.map((skill) => (
                  <SkillTile key={skill.id} skill={skill} isQa={isQa} />
                ))}
              </div>
              {/* Seamless visual loop duplicate (hidden from screen readers) */}
              <div
                aria-hidden="true"
                className="flex shrink-0 items-center gap-3.5 pr-3.5"
              >
                {rowItems.map((skill) => (
                  <SkillTile
                    key={`${skill.id}-dup`}
                    skill={skill}
                    isQa={isQa}
                  />
                ))}
              </div>
            </div>
          </div>
        ))}
      </motion.div>
    </section>
  );
}
