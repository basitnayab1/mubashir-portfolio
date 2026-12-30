import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { useReducedMotionPref } from '../hooks/useMedia';
import { EASE, SectionHeading } from './fx';

type WeightKey = 'price' | 'quality' | 'delivery';
type Weights = Record<WeightKey, number>;

type SampleSupplier = {
  id: string;
  name: string;
  quoteLabel: string;
  leadTime: string;
  scores: Weights;
};

const SAMPLE_SUPPLIERS: SampleSupplier[] = [
  {
    id: 'sup-a',
    name: 'Supplier A — Horizon Industrial',
    quoteLabel: 'AED 412,000',
    leadTime: '18 days',
    scores: { price: 92, quality: 78, delivery: 76 },
  },
  {
    id: 'sup-b',
    name: 'Supplier B — Al-Noor Technical',
    quoteLabel: 'AED 445,000',
    leadTime: '12 days',
    scores: { price: 80, quality: 94, delivery: 86 },
  },
  {
    id: 'sup-c',
    name: 'Supplier C — Gulf Express Trading',
    quoteLabel: 'AED 468,000',
    leadTime: '7 days',
    scores: { price: 74, quality: 84, delivery: 96 },
  },
];

const DEFAULT_WEIGHTS: Weights = { price: 40, quality: 35, delivery: 25 };

/** Adjusts weights so price + quality + delivery always equals 100. */
function rebalanceWeights(prev: Weights, changed: WeightKey, rawValue: number): Weights {
  const nextVal = Math.max(0, Math.min(100, Math.round(rawValue)));
  const others = (['price', 'quality', 'delivery'] as WeightKey[]).filter((k) => k !== changed);
  const remaining = 100 - nextVal;
  const otherSum = prev[others[0]] + prev[others[1]];

  let first = otherSum === 0 ? Math.round(remaining / 2) : Math.round((prev[others[0]] / otherSum) * remaining);
  first = Math.max(0, Math.min(remaining, first));
  const second = remaining - first;

  return {
    ...prev,
    [changed]: nextVal,
    [others[0]]: first,
    [others[1]]: second,
  };
}

export default function BidComparison() {
  const [weights, setWeights] = useState<Weights>(DEFAULT_WEIGHTS);
  const reduced = useReducedMotionPref();

  const ranked = useMemo(() => {
    return SAMPLE_SUPPLIERS.map((s) => {
      const pPart = (s.scores.price * weights.price) / 100;
      const qPart = (s.scores.quality * weights.quality) / 100;
      const dPart = (s.scores.delivery * weights.delivery) / 100;
      const total = Math.round((pPart + qPart + dPart) * 10) / 10;
      return { ...s, total, pPart, qPart, dPart };
    }).sort((a, b) => b.total - a.total);
  }, [weights]);

  const totalWeight = weights.price + weights.quality + weights.delivery;

  return (
    <section id="bid-comparison" className="relative scroll-mt-16 py-16 sm:py-24">
      <SectionHeading
        kicker="Sample data · Evaluation Model"
        title="Weighted Bid Comparison"
        aside={
          <p className="max-w-sm text-sm text-mist">
            <span className="mr-2 inline-block rounded border border-crimson-2/40 bg-crimson/15 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-crimson-2">
              Sample data
            </span>
            Adjust Price, Quality, and Delivery weights (always 100%) to see live supplier ranking and score math.
          </p>
        }
      />

      <div className="gutter">
        <div className="grid gap-6 lg:grid-cols-[340px_minmax(0,1fr)]">
          {/* Weight Sliders Panel */}
          <div className="rounded-2xl border border-white/10 bg-ink-2 p-5">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-crimson-2">Evaluation Weights</p>
                <p className="text-xs text-mist">Total: {totalWeight}% (auto-balanced)</p>
              </div>
              <button
                type="button"
                onClick={() => setWeights(DEFAULT_WEIGHTS)}
                className="rounded-md border border-white/15 px-2.5 py-1 text-xs font-semibold text-mist transition hover:border-crimson-2 hover:text-bone"
              >
                Reset
              </button>
            </div>

            <div className="mt-5 space-y-5">
              {(
                [
                  { key: 'price', label: 'Price Competitiveness' },
                  { key: 'quality', label: 'Quality & Compliance' },
                  { key: 'delivery', label: 'Delivery Lead Time' },
                ] as { key: WeightKey; label: string }[]
              ).map(({ key, label }) => (
                <div key={key}>
                  <div className="mb-1.5 flex items-center justify-between text-sm">
                    <label htmlFor={`weight-${key}`} className="font-medium text-bone">
                      {label}
                    </label>
                    <span className="font-mono font-bold text-crimson-2">{weights[key]}%</span>
                  </div>
                  <input
                    id={`weight-${key}`}
                    type="range"
                    min={0}
                    max={100}
                    value={weights[key]}
                    onChange={(e) => setWeights((prev) => rebalanceWeights(prev, key, Number(e.target.value)))}
                    className="h-2 w-full cursor-pointer accent-[#d4af63]"
                  />
                </div>
              ))}
            </div>

            <div className="mt-6 border-t border-white/10 pt-4">
              <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.2em] text-smoke">Quick Presets</p>
              <div className="flex flex-wrap gap-2">
                {[
                  { label: 'Balanced (40/35/25)', w: { price: 40, quality: 35, delivery: 25 } },
                  { label: 'Cost-First (60/25/15)', w: { price: 60, quality: 25, delivery: 15 } },
                  { label: 'Urgent Delivery (25/30/45)', w: { price: 25, quality: 30, delivery: 45 } },
                ].map((preset) => (
                  <button
                    key={preset.label}
                    type="button"
                    onClick={() => setWeights(preset.w)}
                    className="rounded-lg border border-white/10 bg-ink-3/70 px-2.5 py-1.5 text-xs text-mist transition hover:border-crimson-2/50 hover:text-bone"
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Live Ranked Suppliers */}
          <div className="space-y-3">
            {ranked.map((s, idx) => {
              const winner = idx === 0;
              return (
                <motion.div
                  key={s.id}
                  layout={!reduced}
                  transition={{ duration: 0.35, ease: EASE }}
                  className={`rounded-2xl border p-4 sm:p-5 ${
                    winner ? 'border-crimson-2/60 bg-ink-2 shadow-[0_0_30px_rgba(182,141,64,0.12)]' : 'border-white/10 bg-ink-2/75'
                  }`}
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={`rounded px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                            winner ? 'bg-crimson text-ink' : 'bg-white/10 text-mist'
                          }`}
                        >
                          Rank #{idx + 1}
                        </span>
                        <span className="rounded border border-white/10 px-2 py-0.5 text-[10px] font-semibold text-smoke">
                          Sample data
                        </span>
                        {winner && <span className="text-[11px] font-bold uppercase tracking-wider text-crimson-2">Top Ranked</span>}
                      </div>
                      <h3 className="mt-2 font-display text-2xl tracking-wide text-bone">{s.name}</h3>
                      <p className="text-xs text-mist">
                        Sample Quote: {s.quoteLabel} · Lead Time: {s.leadTime}
                      </p>
                    </div>
                    <div className="text-left sm:text-right">
                      <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-smoke">Weighted Score</p>
                      <p className="font-display text-3xl tracking-wide text-crimson-2 sm:text-4xl">{s.total.toFixed(1)}</p>
                    </div>
                  </div>

                  {/* Breakdown Bar & Formula */}
                  <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-white/10">
                    <div className="h-full rounded-full bg-crimson-2 transition-all duration-300" style={{ width: `${Math.min(100, s.total)}%` }} />
                  </div>
                  <p className="mt-2.5 break-words font-mono text-xs text-mist">
                    ({s.scores.price} × {weights.price}%) + ({s.scores.quality} × {weights.quality}%) + ({s.scores.delivery} × {weights.delivery}%) ={' '}
                    <span className="font-semibold text-bone">
                      {s.pPart.toFixed(1)} + {s.qPart.toFixed(1)} + {s.dPart.toFixed(1)} = {s.total.toFixed(1)} / 100
                    </span>
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
