import { motion } from 'framer-motion';
import { droneSectionData } from '../data/portfolio';
import { EASE, SectionHeading } from './fx';

/** Compact dedicated section for secondary DJI Enterprise / UAV & regulatory experience. */
export default function DroneSection() {
  return (
    <section aria-label="Enterprise UAV and Drone Operations" className="py-12 sm:py-16">
      <SectionHeading
        kicker={droneSectionData.kicker}
        title={droneSectionData.title}
        aside={<p className="max-w-sm text-sm text-mist">{droneSectionData.summary}</p>}
      />
      <div className="gutter">
        <div className="grid gap-4 md:grid-cols-3">
          {droneSectionData.items.map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-6% 0px' }}
              transition={{ duration: 0.55, delay: i * 0.06, ease: EASE }}
              className="rounded-xl border border-white/10 bg-ink-2 p-5"
            >
              <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-crimson-2">{item.label}</p>
              <p className="mt-2 font-display text-2xl tracking-wide text-bone">{item.value}</p>
              <p className="mt-1.5 text-sm leading-relaxed text-mist">{item.detail}</p>
            </motion.div>
          ))}
        </div>
        <div className="mt-5 flex justify-end">
          <a
            href={droneSectionData.cvHref}
            download={droneSectionData.cvDownload}
            className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-ink-2 px-4 py-2 text-xs font-semibold text-bone transition hover:border-crimson-2 hover:text-crimson-2"
          >
            Download Drone Pilot CV (PDF) ↗
          </a>
        </div>
      </div>
    </section>
  );
}
