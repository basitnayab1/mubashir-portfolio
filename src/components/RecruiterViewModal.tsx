import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { getProfile, type ProfileId } from '../data/portfolio';
import { useScrollLock } from '../hooks/smoothScroll';
import { EASE } from './fx';

/** One-screen executive summary tailored for recruiters and hiring managers. */
export default function RecruiterViewModal({ onClose, profileId }: { onClose: () => void; profileId?: ProfileId }) {
  useScrollLock(true);
  const p = getProfile(profileId);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <motion.div
      className="fixed inset-0 z-[145] flex items-center justify-center bg-black/80 p-3 backdrop-blur-md sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      role="dialog"
      aria-modal="true"
      aria-label="Recruiter View Summary"
      onClick={onClose}
    >
      <motion.div
        className="relative max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-white/15 bg-ink-2 p-5 shadow-2xl sm:p-8"
        initial={{ opacity: 0, y: 20, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 12, scale: 0.98 }}
        transition={{ duration: 0.35, ease: EASE }}
        onClick={(e) => e.stopPropagation()}
        data-lenis-prevent
      >
        {/* Header */}
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-white/10 pb-5">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-crimson-2">Recruiter Summary</p>
            <h2 className="mt-1 font-display text-3xl tracking-wide text-bone sm:text-5xl">{p.fullName}</h2>
            <p className="mt-1 text-sm font-semibold text-mist sm:text-base">
              {p.role} · {p.location}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close recruiter view"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/5 text-bone transition hover:border-crimson-2 hover:text-crimson-2"
          >
            ✕
          </button>
        </div>

        {/* 4 Key Verified Metrics */}
        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {p.facts.map((f) => (
            <div key={f.k} className="rounded-xl border border-white/10 bg-ink-3/70 p-3.5">
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-smoke">{f.k}</p>
              <p className="mt-1 font-display text-2xl tracking-wide text-crimson-2 sm:text-3xl">{f.v}</p>
              <p className="mt-0.5 text-xs text-mist">{f.s}</p>
            </div>
          ))}
        </div>

        {/* Experience + Core Capabilities */}
        <div className="mt-6 grid gap-6 md:grid-cols-[1.35fr_1fr]">
          <div>
            <h3 className="text-[11px] font-bold uppercase tracking-[0.26em] text-crimson-2">Experience Snapshot</h3>
            <div className="mt-3 space-y-3">
              {p.experience.slice(0, 3).map((exp) => (
                <div key={`${exp.company}-${exp.role}`} className="rounded-xl border border-white/10 bg-ink/50 p-3.5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="font-semibold text-bone">{exp.role}</p>
                    <span className="text-xs font-medium text-crimson-2">{exp.period}</span>
                  </div>
                  <p className="text-xs text-mist">
                    {exp.company} · {exp.place}
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-bone/80">{exp.points[0]}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col justify-between gap-4">
            <div>
              <h3 className="text-[11px] font-bold uppercase tracking-[0.26em] text-crimson-2">Core Procurement Stack</h3>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {[
                  'Strategic Sourcing',
                  'Semi-Gov Tenders',
                  'RFQs & RFPs',
                  'Odoo Enterprise ERP',
                  'Vendor Scorecards',
                  'Cost Control',
                  'Bills of Entry (BOE)',
                  'SIRA / MOFA / DCAA / GCAA',
                ].map((skill) => (
                  <span key={skill} className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-xs text-bone">
                    {skill}
                  </span>
                ))}
              </div>

              <h3 className="mt-5 text-[11px] font-bold uppercase tracking-[0.26em] text-crimson-2">Status &amp; Readiness</h3>
              <ul className="mt-2 space-y-1.5 text-xs text-mist">
                <li>• Visa: UAE Freelance Visa</li>
                <li>• Driving: Valid UAE Driving License</li>
                <li>• Languages: English (Fluent), Urdu, Punjabi</li>
              </ul>
            </div>

            <div className="flex flex-col gap-2.5 pt-2">
              <a
                href={p.resumePdf ?? '/assets/resumes/mubashir-procurement.pdf'}
                download="Muhammad_Mubashir_Procurement.pdf"
                className="flex min-h-11 items-center justify-center gap-2 rounded-lg bg-crimson px-4 text-sm font-bold text-ink transition hover:bg-crimson-2"
              >
                Download Procurement CV (PDF)
              </a>
              <div className="grid grid-cols-2 gap-2">
                <a
                  href={`mailto:${p.email}?subject=${encodeURIComponent(`Opportunity for ${p.fullName} (${p.role})`)}`}
                  className="flex min-h-10 items-center justify-center rounded-lg border border-white/15 bg-white/5 px-3 text-xs font-semibold text-bone transition hover:border-crimson-2"
                >
                  ✉ Email
                </a>
                {p.links.linkedin && (
                  <a
                    href={p.links.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="flex min-h-10 items-center justify-center rounded-lg border border-white/15 bg-white/5 px-3 text-xs font-semibold text-bone transition hover:border-crimson-2"
                  >
                    LinkedIn ↗
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
