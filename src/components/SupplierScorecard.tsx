import { useState } from 'react';
import { motion } from 'framer-motion';
import { CASE_STUDIES } from '../data/caseStudies';
import { useReducedMotionPref } from '../hooks/useMedia';
import { EASE, SectionHeading } from './fx';

type SupplierMetric = {
  label: string;
  score: number;
};

type SampleScorecard = {
  id: string;
  name: string;
  category: string;
  tier: string;
  overall: number;
  metrics: SupplierMetric[];
  quarterly: { q: string; value: number }[];
};

const SAMPLE_SCORECARDS: SampleScorecard[] = [
  {
    id: 'sc-1',
    name: 'Al-Noor Technical (Sample)',
    category: 'Industrial & Safety Equipment',
    tier: 'Tier 1 · Preferred',
    overall: 91,
    metrics: [
      { label: 'Quality & Compliance', score: 94 },
      { label: 'On-Time Delivery', score: 89 },
      { label: 'RFQ Response SLA', score: 92 },
      { label: 'Cost Competitiveness', score: 88 },
    ],
    quarterly: [
      { q: 'Q1', value: 86 },
      { q: 'Q2', value: 89 },
      { q: 'Q3', value: 90 },
      { q: 'Q4', value: 91 },
    ],
  },
  {
    id: 'sc-2',
    name: 'Horizon Industrial (Sample)',
    category: 'Hardware & Field Supplies',
    tier: 'Tier 2 · Approved',
    overall: 84,
    metrics: [
      { label: 'Quality & Compliance', score: 82 },
      { label: 'On-Time Delivery', score: 79 },
      { label: 'RFQ Response SLA', score: 85 },
      { label: 'Cost Competitiveness', score: 92 },
    ],
    quarterly: [
      { q: 'Q1', value: 78 },
      { q: 'Q2', value: 81 },
      { q: 'Q3', value: 83 },
      { q: 'Q4', value: 84 },
    ],
  },
  {
    id: 'sc-3',
    name: 'Gulf Express Trading (Sample)',
    category: 'Freight & Rapid Fulfillment',
    tier: 'Tier 1 · Fast-Track',
    overall: 88,
    metrics: [
      { label: 'Quality & Compliance', score: 85 },
      { label: 'On-Time Delivery', score: 96 },
      { label: 'RFQ Response SLA', score: 94 },
      { label: 'Cost Competitiveness', score: 76 },
    ],
    quarterly: [
      { q: 'Q1', value: 84 },
      { q: 'Q2', value: 85 },
      { q: 'Q3', value: 87 },
      { q: 'Q4', value: 88 },
    ],
  },
];

export default function SupplierScorecard() {
  const [selected, setSelected] = useState(0);
  const reduced = useReducedMotionPref();
  const card = SAMPLE_SCORECARDS[selected];

  return (
    <section id="scorecard" className="relative scroll-mt-16 py-16 sm:py-24">
      <SectionHeading
        kicker="Sample data · Vendor Governance"
        title="Supplier Scorecard"
        aside={
          <p className="max-w-sm text-sm text-mist">
            <span className="mr-2 inline-block rounded border border-crimson-2/40 bg-crimson/15 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-crimson-2">
              Sample data
            </span>
            Quarterly vendor SLA, quality, and delivery tracking model.
          </p>
        }
      />

      <div className="gutter">
        <div className="rounded-2xl border border-white/10 bg-ink-2 p-5 sm:p-7">
          {/* Supplier Tabs */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Sample suppliers">
              {SAMPLE_SCORECARDS.map((s, i) => (
                <button
                  key={s.id}
                  type="button"
                  role="tab"
                  aria-selected={i === selected}
                  onClick={() => setSelected(i)}
                  className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition sm:text-sm ${
                    i === selected
                      ? 'bg-crimson text-ink font-bold'
                      : 'border border-white/10 bg-ink-3/70 text-mist hover:border-crimson-2/50 hover:text-bone'
                  }`}
                >
                  {s.name}
                </button>
              ))}
            </div>
            <span className="rounded border border-white/15 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-crimson-2">
              Sample data · {card.tier}
            </span>
          </div>

          {/* Animated Scorecard Metrics & Quarterly Trend Chart */}
          <div className="mt-6 grid gap-6 lg:grid-cols-[1.2fr_1fr]">
            <div className="space-y-4">
              <div className="flex items-baseline justify-between">
                <div>
                  <h3 className="font-display text-2xl tracking-wide text-bone sm:text-3xl">{card.name}</h3>
                  <p className="text-xs text-mist">{card.category}</p>
                </div>
                <div className="text-right">
                  <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-smoke">Overall Score</p>
                  <p className="font-display text-4xl tracking-wide text-crimson-2">{card.overall}/100</p>
                </div>
              </div>

              <div className="space-y-3 pt-2">
                {card.metrics.map((m, i) => (
                  <div key={m.label}>
                    <div className="mb-1 flex justify-between text-xs sm:text-sm">
                      <span className="text-bone">{m.label}</span>
                      <span className="font-mono font-bold text-crimson-2">{m.score}%</span>
                    </div>
                    <div className="h-2.5 w-full overflow-hidden rounded-full bg-white/10">
                      <motion.div
                        className="h-full rounded-full bg-crimson-2"
                        initial={{ width: 0 }}
                        whileInView={{ width: `${m.score}%` }}
                        viewport={{ once: true }}
                        animate={{ width: `${m.score}%` }}
                        transition={{ duration: reduced ? 0 : 0.65, delay: reduced ? 0 : i * 0.06, ease: EASE }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Quarterly Trend Chart */}
            <div className="flex flex-col justify-between rounded-xl border border-white/10 bg-ink/60 p-5">
              <div className="flex items-center justify-between">
                <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-crimson-2">Quarterly SLA Trend</p>
                <span className="text-[10px] font-semibold uppercase tracking-wider text-smoke">Sample data</span>
              </div>
              <div className="mt-6 flex h-44 items-end justify-around gap-4 border-b border-white/10 pb-2">
                {card.quarterly.map((item, idx) => (
                  <div key={item.q} className="flex h-full flex-1 flex-col items-center justify-end gap-2">
                    <span className="font-mono text-xs font-bold text-bone">{item.value}</span>
                    <motion.div
                      className="w-full max-w-[46px] rounded-t-md bg-gradient-to-t from-crimson/70 to-crimson-2"
                      initial={{ height: 0 }}
                      whileInView={{ height: `${item.value}%` }}
                      viewport={{ once: true }}
                      animate={{ height: `${item.value}%` }}
                      transition={{ duration: reduced ? 0 : 0.6, delay: reduced ? 0 : idx * 0.08, ease: EASE }}
                    />
                  </div>
                ))}
              </div>
              <div className="mt-2 flex justify-around text-xs font-semibold text-mist">
                {card.quarterly.map((item) => (
                  <span key={item.q}>{item.q}</span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Case Study Template (Challenge, Action, Result) — hidden until real cases are added */}
        {CASE_STUDIES.length > 0 && (
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {CASE_STUDIES.map((cs) => (
              <article key={cs.id} className="rounded-2xl border border-white/10 bg-ink-2 p-6">
                <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-crimson-2">{cs.sector}</p>
                <h3 className="mt-1 font-display text-2xl tracking-wide text-bone">{cs.title}</h3>
                <dl className="mt-4 space-y-3 text-sm">
                  <div>
                    <dt className="text-[11px] font-bold uppercase tracking-wider text-smoke">Challenge</dt>
                    <dd className="mt-0.5 text-bone/85">{cs.challenge}</dd>
                  </div>
                  <div>
                    <dt className="text-[11px] font-bold uppercase tracking-wider text-smoke">Action</dt>
                    <dd className="mt-0.5 text-bone/85">{cs.action}</dd>
                  </div>
                  <div>
                    <dt className="text-[11px] font-bold uppercase tracking-wider text-crimson-2">Result</dt>
                    <dd className="mt-0.5 font-medium text-bone">{cs.result}</dd>
                  </div>
                </dl>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
