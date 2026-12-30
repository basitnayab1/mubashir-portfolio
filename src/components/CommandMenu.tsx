import { useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { getProfile, type ProfileId } from '../data/portfolio';
import { useScrollLock, useSmoothScroll } from '../hooks/smoothScroll';
import { EASE } from './fx';

type CommandItem = {
  id: string;
  group: 'Actions' | 'Sections';
  label: string;
  hint: string;
  run: () => void;
};

export default function CommandMenu({
  onClose,
  onOpenRecruiter,
  profileId,
}: {
  onClose: () => void;
  onOpenRecruiter: () => void;
  profileId?: ProfileId;
}) {
  const [locked, setLocked] = useState(true);
  useScrollLock(locked);
  const p = getProfile(profileId);
  const { scrollTo } = useSmoothScroll();
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const items: CommandItem[] = useMemo(() => {
    const jump = (target: string, offset = -64) => {
      setLocked(false);
      onClose();
      window.setTimeout(() => scrollTo(target, { offset }), 20);
    };
    return [
      {
        id: 'download-cv',
        group: 'Actions',
        label: 'Download Procurement CV (PDF)',
        hint: 'PDF',
        run: () => {
          const a = document.createElement('a');
          a.href = p.resumePdf ?? '/assets/resumes/mubashir-procurement.pdf';
          a.download = 'Muhammad_Mubashir_Procurement.pdf';
          a.click();
          onClose();
        },
      },
      {
        id: 'contact-email',
        group: 'Actions',
        label: `Contact ${p.displayName} (Email)`,
        hint: p.email,
        run: () => {
          window.location.href = `mailto:${p.email}?subject=${encodeURIComponent(`Procurement Opportunity — ${p.fullName}`)}`;
          onClose();
        },
      },
      {
        id: 'recruiter-view',
        group: 'Actions',
        label: 'Open Recruiter View Summary',
        hint: '1-Page',
        run: () => {
          onClose();
          onOpenRecruiter();
        },
      },
      { id: 'sec-top', group: 'Sections', label: 'Top / Hero', hint: 'Section', run: () => jump('#top', 0) },
      { id: 'sec-chain', group: 'Sections', label: 'Interactive Supply Chain', hint: '3D / 2D', run: () => jump('#supply-chain') },
      { id: 'sec-bid', group: 'Sections', label: 'Weighted Bid Comparison', hint: 'Sample data', run: () => jump('#bid-comparison') },
      { id: 'sec-scorecard', group: 'Sections', label: 'Supplier Scorecard', hint: 'Sample data', run: () => jump('#scorecard') },
      { id: 'sec-about', group: 'Sections', label: 'Overview & Executive Profile', hint: 'Section', run: () => jump('#about') },
      { id: 'sec-originals', group: 'Sections', label: 'Key Initiatives', hint: 'Section', run: () => jump('#originals') },
      { id: 'sec-skills', group: 'Sections', label: 'Core Capabilities', hint: 'Section', run: () => jump('#skills') },
      { id: 'sec-picks', group: 'Sections', label: 'Key Results', hint: 'Section', run: () => jump('#picks') },
      { id: 'sec-journey', group: 'Sections', label: 'Career Timeline', hint: 'Section', run: () => jump('#journey') },
      { id: 'sec-moments', group: 'Sections', label: 'Credentials & Visa', hint: 'Section', run: () => jump('#moments') },
      { id: 'sec-story', group: 'Sections', label: 'CV & Resumes', hint: 'Section', run: () => jump('#story') },
      { id: 'sec-contact', group: 'Sections', label: 'Contact Section', hint: 'Section', run: () => jump('#contact') },
    ];
  }, [onClose, onOpenRecruiter, p.displayName, p.email, p.fullName, p.resumePdf, scrollTo]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter((item) => item.label.toLowerCase().includes(q) || item.group.toLowerCase().includes(q));
  }, [items, query]);

  const safeIndex = filtered.length > 0 ? Math.min(activeIndex, filtered.length - 1) : 0;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((i) => (filtered.length ? (i + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((i) => (filtered.length ? (i - 1 + filtered.length) % filtered.length : 0));
      } else if (e.key === 'Enter' && filtered[safeIndex]) {
        e.preventDefault();
        filtered[safeIndex].run();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [filtered, onClose, safeIndex]);

  return (
    <motion.div
      className="fixed inset-0 z-[160] flex items-start justify-center bg-black/75 p-4 pt-16 backdrop-blur-sm sm:pt-24"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      role="dialog"
      aria-modal="true"
      aria-label="Command menu"
      onClick={onClose}
    >
      <motion.div
        className="w-full max-w-lg overflow-hidden rounded-2xl border border-white/15 bg-ink-2 shadow-2xl"
        initial={{ opacity: 0, y: -12, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: -12, scale: 0.98 }}
        transition={{ duration: 0.2, ease: EASE }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3">
          <span className="text-sm text-crimson-2">⌘</span>
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIndex(0);
            }}
            placeholder="Jump to section, download CV, or contact..."
            className="w-full bg-transparent text-sm text-bone placeholder:text-smoke focus:outline-none"
            aria-label="Search commands"
          />
          <button
            type="button"
            onClick={onClose}
            className="rounded border border-white/15 px-2 py-0.5 text-[10px] font-semibold text-mist hover:text-bone"
          >
            ESC
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-2" data-lenis-prevent>
          {filtered.length === 0 ? (
            <p className="px-3 py-6 text-center text-sm text-mist">No matching commands.</p>
          ) : (
            filtered.map((item, idx) => {
              const isSelected = idx === safeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={item.run}
                  className={`flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-sm transition ${
                    isSelected ? 'bg-crimson/20 text-bone ring-1 ring-crimson-2/50' : 'text-mist hover:bg-white/5 hover:text-bone'
                  }`}
                >
                  <span>
                    <span className="mr-2 text-[10px] font-bold uppercase tracking-wider text-crimson-2">{item.group}</span>
                    {item.label}
                  </span>
                  <span className="text-xs text-smoke">{item.hint}</span>
                </button>
              );
            })
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}
