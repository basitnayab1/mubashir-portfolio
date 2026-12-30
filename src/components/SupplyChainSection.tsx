import { lazy, Suspense, useState } from 'react';
import { motion } from 'framer-motion';
import { hasWebGL } from '../hooks/useMedia';
import { EASE, SectionHeading } from './fx';

const SupplyChainFlow = lazy(() => import('../three/SupplyChainFlow'));

type SupplyStage = {
  id: string;
  label: string;
  summary: string;
  work: string[];
  metric: string;
};

const STAGES: SupplyStage[] = [
  {
    id: 'requirement',
    label: 'Requirement',
    summary: 'Aligning technical specifications and project scope before sourcing begins.',
    work: [
      'Manage day-to-day and project-based purchasing intake at Technoai FZE LLC.',
      'Validate item specs, quantities, and compliance requirements for Dubai semi-government entities.',
    ],
    metric: 'Team of 6 · End-to-End Scope',
  },
  {
    id: 'rfq',
    label: 'RFQ',
    summary: 'Issuing structured RFQs and RFPs to vetted local and international suppliers.',
    work: [
      'Prepare, issue, and maintain live RFQ logs and procurement trackers.',
      'Manage competitive tenders, RFQs, and RFPs for Dubai semi-government clients.',
    ],
    metric: '~70–80% Tender Win Rate',
  },
  {
    id: 'evaluation',
    label: 'Evaluation',
    summary: 'Comparing vendor proposals on cost, quality, lead time, and compliance.',
    work: [
      'Analyze complex RFQs/RFPs to select best-value suppliers across local and global markets.',
      'Maintain supplier performance scorecards and risk-mitigation checks.',
    ],
    metric: 'Strict Approval Workflows',
  },
  {
    id: 'negotiation',
    label: 'Negotiation',
    summary: 'Securing favorable pricing, SLAs, and payment milestones.',
    work: [
      'Negotiate high-value equipment supply contracts and freight forwarding rates.',
      'Drive cost control and margin optimization across multi-million AED tenders.',
    ],
    metric: 'Largest Tender: AED 3.5M',
  },
  {
    id: 'po',
    label: 'PO',
    summary: 'Issuing Purchase Orders and tracking approvals in Odoo Enterprise ERP.',
    work: [
      'Create and track Purchase Orders (POs), Sales Orders (SOs), and invoice verification in Odoo ERP.',
      'Coordinate payment terms and approval milestones with finance.',
    ],
    metric: 'AED 25M+ Sales in 2026',
  },
  {
    id: 'delivery',
    label: 'Delivery',
    summary: 'Coordinating air/sea freight, customs clearance, and regulatory sign-offs.',
    work: [
      'Prepare Bills of Entry (BOE) with HS codes, weights, values, and AWB/BOL verification.',
      'Handled product approval documentation (SIRA, MOFA, MOIAT, DCAA, GCAA) and warehouse dispatch.',
    ],
    metric: 'Mainland & Free Zone',
  },
];

function Pipeline2DFallback({ active, onSelect }: { active: number; onSelect: (i: number) => void }) {
  return (
    <div className="grid grid-cols-2 gap-2.5 py-4 sm:grid-cols-3 lg:grid-cols-6">
      {STAGES.map((stage, i) => {
        const isActive = i === active;
        return (
          <button
            key={stage.id}
            type="button"
            onClick={() => onSelect(i)}
            className={`rounded-xl border p-3.5 text-left transition ${
              isActive
                ? 'border-crimson-2 bg-crimson/15 text-bone'
                : 'border-white/10 bg-ink-3/60 text-mist hover:border-white/25 hover:text-bone'
            }`}
          >
            <span className="block text-[10px] font-bold uppercase tracking-[0.2em] text-crimson-2">0{i + 1}</span>
            <span className="mt-1 block font-display text-xl tracking-wide">{stage.label}</span>
          </button>
        );
      })}
    </div>
  );
}

export default function SupplyChainSection() {
  const [active, setActive] = useState(0);
  const webgl = hasWebGL();
  const stage = STAGES[active];

  return (
    <section id="supply-chain" className="relative scroll-mt-16 py-16 sm:py-24">
      <SectionHeading
        kicker="Procurement Lifecycle"
        title="Interactive Supply Chain"
        aside={<p className="max-w-sm text-sm text-mist">Select any stage from Requirement to Delivery to inspect my verified workflow and results.</p>}
      />

      <div className="gutter">
        <div className="overflow-hidden rounded-2xl border border-white/10 bg-ink-2 p-4 sm:p-6">
          {webgl ? (
            <Suspense fallback={<Pipeline2DFallback active={active} onSelect={setActive} />}>
              <SupplyChainFlow
                stages={STAGES.map((s) => ({ id: s.id, label: s.label }))}
                activeIndex={active}
                onSelect={setActive}
              />
            </Suspense>
          ) : (
            <Pipeline2DFallback active={active} onSelect={setActive} />
          )}

          {/* Accessible Stage Selector Strip */}
          <div className="mt-2 flex flex-wrap gap-2 border-t border-white/10 pt-4" role="tablist" aria-label="Supply chain stages">
            {STAGES.map((s, i) => {
              const isActive = i === active;
              return (
                <button
                  key={s.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActive(i)}
                  className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition sm:text-sm ${
                    isActive
                      ? 'bg-crimson text-ink font-bold'
                      : 'border border-white/10 bg-ink-3/60 text-mist hover:border-crimson-2/50 hover:text-bone'
                  }`}
                >
                  {i + 1}. {s.label}
                </button>
              );
            })}
          </div>

          {/* Selected Stage Details */}
          <motion.div
            key={stage.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, ease: EASE }}
            className="mt-5 grid gap-4 rounded-xl border border-white/10 bg-ink/60 p-4 sm:grid-cols-[1fr_auto] sm:items-center sm:p-5"
          >
            <div>
              <div className="flex flex-wrap items-center gap-3">
                <span className="text-[11px] font-bold uppercase tracking-[0.24em] text-crimson-2">Stage 0{active + 1}</span>
                <h3 className="font-display text-2xl tracking-wide text-bone sm:text-3xl">{stage.label}</h3>
              </div>
              <p className="mt-1 text-sm text-mist">{stage.summary}</p>
              <ul className="mt-3 space-y-1.5 text-sm text-bone/85">
                {stage.work.map((line) => (
                  <li key={line} className="flex gap-2">
                    <span className="text-crimson-2">•</span>
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-xl border border-crimson-2/30 bg-crimson/10 px-4 py-3 text-left sm:text-right">
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-crimson-2">Verified Proof</p>
              <p className="mt-1 font-display text-xl tracking-wide text-bone sm:text-2xl">{stage.metric}</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
