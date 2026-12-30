import Turntable from './Turntable';
import { lazy, Suspense, useRef } from 'react';
import { motion, useMotionValue, useScroll, useSpring, useTransform } from 'framer-motion';
import { getProfile, type ProfileId } from '../data/portfolio';
import { hasWebGL, useFinePointer, useMedia, useReducedMotionPref } from '../hooks/useMedia';
import type { HeroChip } from '../three/HeroScene';
import { useSmoothScroll } from '../hooks/smoothScroll';
import { EASE, Magnetic, Particles } from './fx';

// 3D object behind the portrait; three.js loads only on tablet/desktop with WebGL
const HeroScene = lazy(() => import('../three/HeroScene'));

/** Chip positions (percent of the visual box) for the 3D scene's labels, in the same order as `floating`. */
const CHIP_SPOTS: Omit<HeroChip, 'text' | 'sub'>[] = [
  { x: 6, y: 24, align: 'left' },
  { x: 98, y: 16, align: 'right' },
  { x: 97, y: 66, align: 'right' },
];

const container = { hidden: {}, show: { transition: { staggerChildren: 0.09, delayChildren: 0.25 } } };
const item = {
  hidden: { opacity: 0, y: 28, filter: 'blur(10px)' },
  show: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.9, ease: EASE } },
};

export default function Hero({ onRecruiterView, profileId }: { onPlay?: () => void; onResume?: () => void; onRecruiterView: () => void; profileId: ProfileId }) {
  const ref = useRef<HTMLElement>(null);
  const fine = useFinePointer();
  const reduced = useReducedMotionPref();
  const { scrollTo } = useSmoothScroll();
  const p = getProfile(profileId);

  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const imgY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const imgScale = useTransform(scrollYProgress, [0, 1], [1, 1.12]);
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '-30%']);
  const fade = useTransform(scrollYProgress, [0, 0.75], [1, 0]);
  const blackout = useTransform(scrollYProgress, [0.35, 1], [0, 1]);

  // pointer parallax (desktop)
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const px = useSpring(mx, { stiffness: 60, damping: 18 });
  const py = useSpring(my, { stiffness: 60, damping: 18 });
  const imgRotY = useTransform(px, [-1, 1], [-4, 4]);
  const imgRotX = useTransform(py, [-1, 1], [3, -3]);
  const imgShiftX = useTransform(px, [-1, 1], [-10, 10]);
  const chipX = useTransform(px, [-1, 1], [18, -18]);
  const chipY = useTransform(py, [-1, 1], [12, -12]);
  const glowX = useTransform(px, [-1, 1], ['-6%', '6%']);

  const md = useMedia('(min-width: 768px)');
  const scene3d = md && hasWebGL();

  const floating = [
    { text: 'AED 25M+ Sales (2026)', sub: 'Semi-Gov Tenders (Dubai)', pos: 'left-[2%] top-[30%]', depth: 1 },
    { text: 'DJI Dock 3 Certified', sub: 'Enterprise UAV Pilot', pos: 'right-[0%] top-[18%]', depth: -1 },
    { text: 'Customs & Logistics', sub: 'Handled product approval documentation (SIRA, MOFA, MOIAT, DCAA, GCAA)', pos: 'right-[4%] bottom-[24%]', depth: 0.6 },
  ];

  return (
    <section
      id="top"
      ref={ref}
      className="relative min-h-[100svh] overflow-hidden"
      onPointerMove={(e) => {
        if (!fine || reduced) return;
        mx.set((e.clientX / window.innerWidth) * 2 - 1);
        my.set((e.clientY / window.innerHeight) * 2 - 1);
      }}
      onPointerLeave={() => { mx.set(0); my.set(0); }}
    >
      {/* atmosphere with specialist accent glow */}
      <motion.div aria-hidden className="absolute inset-0" style={{ x: glowX }}>
        <div
          className="absolute right-[-10%] top-[-10%] h-[90vh] w-[80vw] rounded-full blur-2xl lg:right-[-4%] lg:w-[60vw]"
          style={{ background: `radial-gradient(closest-side, ${p.color}44, ${p.color}10 55%, transparent)` }}
        />
        <div className="absolute bottom-[-20%] left-[-10%] h-[70vh] w-[60vw] rounded-full bg-[radial-gradient(closest-side,rgba(20,35,70,0.35),transparent)] blur-2xl" />
      </motion.div>
      <Particles className="z-[1]" />
      <div aria-hidden className="absolute inset-0 z-[1] overflow-hidden">
        <span className="light-streak left-[40%] top-[22%] w-[50vw]" style={{ animationDelay: '1.2s' }} />
        <span className="light-streak left-[30%] top-[64%] w-[40vw]" style={{ animationDelay: '3.6s' }} />
        <span className="light-streak left-[55%] top-[44%] w-[30vw]" style={{ animationDelay: '5.2s' }} />
      </div>

      {/* portrait visual / specialist key art */}
      <motion.div
        className="absolute inset-x-0 top-12 z-[2] flex h-[64svh] items-end justify-center sm:h-[70svh] lg:bottom-0 lg:left-auto lg:right-[3vw] lg:top-20 lg:h-auto lg:w-[54vw] xl:right-[6vw] xl:w-[48vw]"
        style={{ y: imgY, scale: imgScale, opacity: fade }}
      >
        <motion.div
          className="relative h-full w-full lg:h-[86vh]"
          style={{ rotateY: imgRotY, rotateX: imgRotX, x: imgShiftX, transformPerspective: 1200 }}
          initial={{ clipPath: 'inset(100% -30% -10% -30%)', opacity: 0 }}
          animate={{ clipPath: 'inset(-30% -30% -10% -30%)', opacity: 1 }}
          transition={{ duration: 1.6, ease: EASE, delay: 0.1 }}
        >
          {/* A lit floor anchors the cutout in the scene. */}
          <div aria-hidden className="pointer-events-none absolute bottom-[0%] left-1/2 h-[14%] w-[76%] -translate-x-1/2 rounded-[50%] border border-white/10 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.12),rgba(255,255,255,0.03)_43%,transparent_72%)] shadow-[0_18px_38px_rgba(0,0,0,0.8)] [transform:translateX(-50%)_rotateX(68deg)]" />
          <div aria-hidden className="pointer-events-none absolute bottom-[1%] left-1/2 h-[10%] w-[50%] -translate-x-1/2 rounded-[50%] blur-xl" style={{ background: `${p.color}38` }} />
          {/* accent rim light ring (CSS version when the 3D scene is off) */}
          {!scene3d && (
          <div
            aria-hidden
            className="absolute bottom-[8%] left-1/2 h-[78%] w-[78%] -translate-x-1/2 rounded-full border shadow-[0_0_120px_rgba(182,141,64,0.24),inset_0_0_80px_rgba(182,141,64,0.12)]"
            style={{
              borderColor: `${p.color}40`,
              boxShadow: `0 0 120px ${p.color}44, inset 0 0 80px ${p.color}22`,
            }}
          />
          )}
          {!scene3d && (
            <div aria-hidden className="pointer-events-none absolute bottom-[16%] left-1/2 h-[65%] w-[68%] -translate-x-1/2 rounded-full border border-white/10 [transform:translateX(-50%)_rotate(-18deg)_rotateY(65deg)]" style={{ boxShadow: `0 0 35px ${p.color}30, inset 0 0 30px ${p.color}18` }} />
          )}
          {scene3d && (
            <Suspense fallback={null}>
              <HeroScene
                key={profileId}
                kind={profileId}
                color={p.color}
                chips={floating.map((f, i) => ({ text: f.text, sub: f.sub, ...CHIP_SPOTS[i] }))}
              />
            </Suspense>
          )}
          {p.turntable ? (
            <div className="absolute inset-0 flex items-end justify-center">
              {/* soft floor shadow so the model sits on the page instead of floating */}
              <div aria-hidden className="absolute bottom-[2%] left-1/2 h-[7%] w-[46%] -translate-x-1/2 rounded-[50%] bg-black/70 blur-2xl" />
              <Turntable
                data={p.turntable}
                alt={p.portrait.alt}
                className="absolute bottom-0 left-1/2 h-[92%] -translate-x-1/2 drop-shadow-[0_30px_60px_rgba(0,0,0,0.6)] [mask-image:linear-gradient(to_bottom,black_72%,transparent_99%)]"
              />
              <div className="pointer-events-none absolute top-6 right-6 hidden sm:flex items-center gap-2 rounded-full bg-black/60 border border-crimson/40 px-3 py-1 backdrop-blur text-[10px] font-mono tracking-widest text-bone">
                <span aria-hidden>⟲</span>
                <span>360° · DRAG TO ROTATE</span>
              </div>
            </div>
          ) : (
            <img
              src={p.portrait.src}
              srcSet={p.portrait.srcSet}
              sizes="(max-width: 1024px) 100vw, 54vw"
              alt={p.portrait.alt}
              className="absolute bottom-0 left-1/2 h-full w-auto max-w-none -translate-x-1/2 object-contain object-bottom drop-shadow-[0_30px_60px_rgba(0,0,0,0.6)] [mask-image:linear-gradient(to_bottom,black_62%,transparent_97%)]"
            />
          )}
          {/* rim light on image edge */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 mix-blend-screen"
            style={{ background: `radial-gradient(60% 50% at 80% 30%, ${p.color}28, transparent 70%)` }}
          />

          {/* floating UI chips (the 3D scene draws its own, with leader lines) */}
          {!scene3d &&
            floating.map((f, i) => <FloatChip key={f.text} {...f} index={i} mx={chipX} my={chipY} />)}
        </motion.div>
      </motion.div>

      {/* readability gradients */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-[40svh] z-[3] h-[36svh] bg-gradient-to-b from-transparent via-ink/70 to-ink lg:hidden" />
      <div aria-hidden className="pointer-events-none absolute inset-0 z-[3] hidden bg-[linear-gradient(90deg,var(--color-ink)_0%,rgba(7,11,20,0.75)_32%,transparent_58%)] lg:block" />
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 z-[3] h-48 bg-gradient-to-t from-ink to-transparent" />

      {/* copy */}
      <motion.div
        className="gutter relative z-[4] flex min-h-[100svh] flex-col justify-end pb-12 pt-[48svh] sm:pb-20 sm:pt-[54svh] lg:max-w-[52vw] lg:justify-center lg:pb-0 lg:pt-24"
        style={{ y: textY, opacity: fade }}
        variants={container}
        initial="hidden"
        animate="show"
      >
        <motion.div variants={item} className="mb-3 flex flex-wrap items-center gap-2.5">
          <span className="rounded-full border border-crimson-2/40 bg-crimson/15 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-crimson-2">
            {p.badge}
          </span>
          <span className="text-xs font-medium tracking-[0.14em] text-mist uppercase">{p.location}</span>
        </motion.div>
        <motion.h1 variants={item} className="font-display leading-[0.86] tracking-[0.02em] text-bone" style={{ fontSize: 'clamp(2.8rem, 7.5vw, 6.2rem)' }}>
          <span className="shimmer-text">{p.fullName}</span>
        </motion.h1>
        <motion.p variants={item} className="mt-2 font-sans text-base font-bold tracking-[0.14em] text-crimson-2 sm:text-xl">
          {p.role}
        </motion.p>

        {/* 3 Key Results */}
        <motion.div variants={item} className="mt-5 grid max-w-xl grid-cols-3 gap-2 sm:gap-3.5">
          {[
            { val: 'AED 25M+', label: '2026 Sales (Team of 6)' },
            { val: '~70–80%', label: 'Tender Win Rate' },
            { val: 'AED 3.5M', label: 'Largest Tender Won' },
          ].map((stat) => (
            <div key={stat.label} className="rounded-xl border border-white/10 bg-ink-2/85 p-2.5 backdrop-blur sm:p-3">
              <p className="font-display text-lg tracking-wide text-crimson-2 sm:text-3xl">{stat.val}</p>
              <p className="mt-0.5 text-[10px] leading-snug text-mist sm:text-xs">{stat.label}</p>
            </div>
          ))}
        </motion.div>

        <motion.p variants={item} className="mt-4 max-w-xl text-sm leading-relaxed text-bone/85 sm:text-base">
          {p.intro}
        </motion.p>

        <motion.div variants={item} className="mt-6 flex flex-wrap items-center gap-2.5 sm:mt-8 sm:gap-3">
          <Magnetic>
            <a
              href={p.resumePdf ?? '/assets/resumes/mubashir-procurement.pdf'}
              download="Muhammad_Mubashir_Procurement.pdf"
              data-cursor="link"
              className="flex min-h-11 items-center gap-2 rounded-md bg-crimson px-5 py-2.5 text-sm font-bold text-ink transition hover:bg-crimson-2 sm:min-h-12 sm:px-7 sm:py-3 sm:text-[15px]"
            >
              Download CV
            </a>
          </Magnetic>
          <Magnetic>
            <a
              href={`mailto:${p.email}?subject=${encodeURIComponent(`Procurement Opportunity — ${p.fullName}`)}`}
              data-cursor="link"
              className="glass flex min-h-11 items-center gap-2 rounded-md px-5 py-2.5 text-sm font-semibold text-bone transition hover:border-crimson-2/60 hover:bg-white/10 sm:min-h-12 sm:px-7 sm:py-3 sm:text-[15px]"
            >
              Contact
            </a>
          </Magnetic>
          <Magnetic>
            <button
              type="button"
              data-cursor="view"
              onClick={onRecruiterView}
              className="glass flex min-h-11 items-center gap-2 rounded-md border border-crimson-2/40 px-4 py-2.5 text-sm font-semibold text-crimson-2 transition hover:bg-crimson/15 sm:min-h-12 sm:px-6 sm:py-3 sm:text-[15px]"
            >
              Recruiter view
            </button>
          </Magnetic>
          <button
            type="button"
            onClick={() => scrollTo('#about')}
            aria-label="Scroll to overview"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-white/25 text-base text-bone transition hover:border-crimson-2 hover:text-crimson-2 sm:h-12 sm:w-12"
          >
            ↓
          </button>
        </motion.div>
      </motion.div>

      <motion.div aria-hidden className="pointer-events-none absolute inset-0 z-[5] bg-ink" style={{ opacity: blackout }} />
    </section>
  );
}

type MV = ReturnType<typeof useTransform<number, number>>;

function FloatChip({ text, sub, pos, depth, index, mx, my }: { text: string; sub: string; pos: string; depth: number; index: number; mx: MV; my: MV }) {
  const reduced = useReducedMotionPref();
  const x = useTransform(mx, (n: number) => n * depth);
  const y = useTransform(my, (n: number) => n * depth);
  return (
    <motion.div
      className={`glass absolute hidden rounded-xl border border-white/20 px-4 py-2.5 shadow-[0_16px_30px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.2)] [transform-style:preserve-3d] md:block ${pos}`}
      style={{ x, y }}
      initial={{ opacity: 0, filter: 'blur(6px)' }}
      animate={{ opacity: 1, filter: 'blur(0px)' }}
      transition={{ duration: 0.9, delay: 1.2 + index * 0.18, ease: EASE }}
    >
      <motion.div animate={reduced ? undefined : { y: [0, -6, 0] }} transition={{ duration: 5 + index, repeat: Infinity, ease: 'easeInOut' }}>
        <p className="text-sm font-semibold text-bone">{text}</p>
        <p className="text-[10px] uppercase tracking-[0.2em] text-mist">{sub}</p>
      </motion.div>
    </motion.div>
  );
}
