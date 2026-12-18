import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Check,
  Copy,
  ExternalLink,
  Github,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
  Users,
} from 'lucide-react';
import {
  CONTACT_DATA,
  HERO_DATA,
  SOCIAL_LINKS,
  type SocialLinkItem,
} from '../data/portfolioData';
import { usePortfolioStore } from '../store/usePortfolioStore';
import { ApLogo } from './ApLogo';

function SocialIcon({ id }: { id: SocialLinkItem['id'] }) {
  switch (id) {
    case 'linkedin':
      return <Linkedin className="h-4 w-4 shrink-0" aria-hidden="true" />;
    case 'github':
      return <Github className="h-4 w-4 shrink-0" aria-hidden="true" />;
    case 'instagram':
      return <Instagram className="h-4 w-4 shrink-0" aria-hidden="true" />;
    case 'telegram':
      return <Send className="h-4 w-4 shrink-0" aria-hidden="true" />;
    default:
      // Crisp X / Twitter vector mark
      return (
        <svg
          width="15"
          height="15"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
          className="shrink-0"
        >
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      );
  }
}

export function ContactFooter() {
  const mode = usePortfolioStore((s) => s.mode);
  const toggleMode = usePortfolioStore((s) => s.toggleMode);
  const [copied, setCopied] = useState(false);
  const isQa = mode === 'qa';

  const handleCopyEmail = async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(CONTACT_DATA.email);
      } else {
        throw new Error('Clipboard API unavailable');
      }
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = CONTACT_DATA.email;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand('copy');
      } finally {
        document.body.removeChild(textarea);
      }
    }

    setCopied(true);
    window.setTimeout(() => setCopied(false), 2400);
  };

  return (
    <footer
      id="contact"
      aria-labelledby="contact-heading"
      className="relative z-10 border-t border-white/[0.08] bg-[#0B0D10]/85"
    >
      <div className="mx-auto max-w-6xl px-4 pb-12 pt-16 sm:px-6 lg:px-8 lg:pt-24">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className={`surface-card rounded-2xl p-6 sm:p-10 ${isQa ? 'qa-scanline-card' : ''}`}
        >
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
            {/* Left: Direct Contact & Copy Email */}
            <div className="lg:col-span-5">
              <p className="font-mono text-xs text-[#94A3B8]">07. Get in Touch</p>
              <h2
                id="contact-heading"
                className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-4xl [text-wrap:balance]"
              >
                Let&apos;s build and verify resilient software.
              </h2>
              <p className="mt-4 max-w-lg text-sm leading-relaxed text-[#94A3B8]">
                Open to SDET, QA Automation, Associate Software Engineer, and Java Full Stack roles—plus scoped freelance projects—in Bengaluru, hybrid, or remote.
              </p>

              {/* Direct One-Click Copy Email Row */}
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${CONTACT_DATA.email}`}
                  className="inline-flex min-h-[44px] items-center gap-2.5 rounded-lg border border-white/[0.1] bg-[#0B0D10] px-4 py-2.5 font-mono text-xs text-[#F8FAFC] transition-colors hover:border-white/25 sm:text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
                >
                  <Mail className="h-4 w-4 text-[#94A3B8]" aria-hidden="true" />
                  <span>{CONTACT_DATA.email}</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className={`inline-flex min-h-[44px] min-w-[118px] items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-xs font-semibold whitespace-nowrap transition-all duration-200 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 ${
                    copied
                      ? 'bg-[#10B981] text-[#0B0D10] focus-visible:ring-[#10B981]'
                      : isQa
                      ? 'bg-[#10B981] text-[#0B0D10] hover:bg-[#34D399] focus-visible:ring-[#10B981]'
                      : 'bg-[#F8FAFC] text-[#0B0D10] hover:bg-[#E2E8F0] focus-visible:ring-[#38BDF8]'
                  }`}
                >
                  {copied ? (
                    <span className="inline-flex items-center gap-1.5">
                      <Check className="h-3.5 w-3.5 stroke-[2.5]" aria-hidden="true" />
                      <span>Copied!</span>
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1.5">
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy Email</span>
                    </span>
                  )}
                </button>
              </div>

              {/* Phone & Location Row */}
              <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/[0.08] pt-5 font-mono text-xs text-[#CBD5E1]">
                <a
                  href={CONTACT_DATA.phoneHref}
                  className="inline-flex items-center gap-2 transition-colors hover:text-[#38BDF8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] rounded"
                >
                  <Phone className="h-3.5 w-3.5 text-[#94A3B8]" aria-hidden="true" />
                  <span>{CONTACT_DATA.phone}</span>
                </a>
                <span className="inline-flex items-center gap-2">
                  <MapPin className="h-3.5 w-3.5 text-[#94A3B8]" aria-hidden="true" />
                  <span>{CONTACT_DATA.location}</span>
                </span>
              </div>
            </div>

            {/* Right: 5K+ Social Media Profiles Grid */}
            <div className="lg:col-span-7">
              <div className="flex items-center gap-2 text-xs font-medium text-[#CBD5E1]">
                <Users
                  className={`h-4 w-4 shrink-0 transition-colors duration-300 ${
                    isQa ? 'text-[#10B981]' : 'text-[#38BDF8]'
                  }`}
                  aria-hidden="true"
                />
                <span className="font-display text-sm font-semibold text-[#F8FAFC]">
                  {CONTACT_DATA.socialReachHeadline}
                </span>
              </div>

              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {SOCIAL_LINKS.map((social, idx) => (
                  <a
                    key={social.id}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`group flex items-center justify-between gap-3 rounded-xl border border-white/[0.08] bg-[#0B0D10]/80 px-4 py-3.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] ${
                      idx === 0 ? 'sm:col-span-2' : ''
                    } ${
                      isQa ? 'hover:border-[#10B981]/50' : 'hover:border-[#38BDF8]/50'
                    }`}
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <span
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#14171D] text-[#CBD5E1] transition-colors ${
                          isQa
                            ? 'group-hover:text-[#10B981]'
                            : 'group-hover:text-[#38BDF8]'
                        }`}
                      >
                        <SocialIcon id={social.id} />
                      </span>
                      <div className="min-w-0">
                        <p className="font-display text-sm font-semibold text-[#F8FAFC]">
                          {social.label}
                        </p>
                        <p className="truncate font-mono text-[11px] text-[#94A3B8]">
                          {social.handle}
                        </p>
                      </div>
                    </div>
                    <ExternalLink
                      className="h-3.5 w-3.5 shrink-0 text-[#94A3B8] opacity-60 transition-opacity group-hover:opacity-100"
                      aria-hidden="true"
                    />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Minimal Editorial Bottom Bar */}
        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/[0.08] pt-8 text-xs text-[#94A3B8] sm:flex-row">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={toggleMode}
              aria-label="AP Monogram — Toggle Dev Build or QA Verify mode"
              className="rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
            >
              <ApLogo size={32} mode={mode} interactive />
            </button>
            <span className="font-display font-medium text-[#F8FAFC]">
              {HERO_DATA.name}
            </span>
            <span aria-hidden="true" className="text-white/20">
              ·
            </span>
            <span className="font-mono text-xs text-[#94A3B8]">
              {HERO_DATA.handle}
            </span>
          </div>

          <p className="font-mono text-xs text-[#94A3B8]">
            © 2026 {HERO_DATA.name} · {CONTACT_DATA.location}
          </p>
        </div>
      </div>

      {/* Floating Copied! Toast */}
      <AnimatePresence>
        {copied && (
          <motion.div
            role="status"
            aria-live="polite"
            data-testid="copy-toast"
            initial={{ opacity: 1, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-xl border border-[#34D399]/60 bg-[#10B981] px-4 py-2.5 font-mono text-xs font-semibold text-[#0B0D10] shadow-[0_12px_32px_rgba(16,185,129,0.35)]"
          >
            <Check className="h-4 w-4 stroke-[2.5]" aria-hidden="true" />
            <span>Copied! {CONTACT_DATA.email}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </footer>
  );
}
