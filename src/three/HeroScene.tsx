import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import type { ProfileId } from '../data/portfolio';
import { useReducedMotionPref } from '../hooks/useMedia';

/**
 * HERO SCENE — a 3D object behind each lead's portrait, with the hero's info chips
 * pointing at parts of it through leader lines (as on the Techno AI site).
 *   Basit: an "AI brain" — geodesic neural shell, pulsing nodes, data streaming into a glowing core.
 *   Ahram: a film reel turning in a projector beam, with a film strip arcing around it.
 *   Faraz: a growth engine — 3D bars rising behind a climbing arrow, products and coins in orbit.
 * The canvas only animates while the hero is on screen.
 */

export type HeroChip = { text: string; sub: string; x: number; y: number; align: 'left' | 'right' };

const pointer = { x: 0, y: 0 };

/* ------------------------------- Mubashir: supply-chain & procurement hub ------------------------------- */

function SupplyChainCore({ color, anchors }: { color: THREE.Color; anchors: THREE.Object3D[] }) {
  const hub = useRef<THREE.Group>(null);
  const ringA = useRef<THREE.Group>(null);
  const ringB = useRef<THREE.Group>(null);
  const nodesA = useMemo(() => [0, 2.1, 4.2], []);
  const nodesB = useMemo(() => [1.0, 3.1, 5.2], []);

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    if (hub.current) {
      hub.current.rotation.y = t * 0.16;
      hub.current.rotation.z = Math.sin(t * 0.4) * 0.08;
    }
    if (ringA.current) ringA.current.rotation.z = t * 0.22;
    if (ringB.current) ringB.current.rotation.z = -t * 0.18;
  });

  return (
    <group position={[0, 0.15, -0.5]}>
      {/* Central global sourcing hub */}
      <group ref={hub}>
        <mesh>
          <icosahedronGeometry args={[1.35, 1]} />
          <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.45} wireframe transparent opacity={0.42} />
        </mesh>
        <mesh>
          <octahedronGeometry args={[0.72, 0]} />
          <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.8} metalness={0.5} roughness={0.25} transparent opacity={0.85} />
        </mesh>
        <object3D ref={(o) => o && (anchors[0] = o)} position={[-1.2, 0.7, 0.4]} />
      </group>

      {/* Primary procurement / tender route ring */}
      <group ref={ringA} rotation={[1.15, 0.25, 0]}>
        <mesh>
          <torusGeometry args={[2.35, 0.018, 12, 72]} />
          <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.6} transparent opacity={0.55} />
        </mesh>
        {nodesA.map((angle, i) => (
          <mesh key={i} position={[Math.cos(angle) * 2.35, Math.sin(angle) * 2.35, 0]}>
            <boxGeometry args={[0.2, 0.2, 0.2]} />
            <meshStandardMaterial color="#e0f2fe" emissive={color} emissiveIntensity={0.9} metalness={0.4} roughness={0.2} />
            {i === 0 && <object3D ref={(o) => o && (anchors[1] = o)} />}
          </mesh>
        ))}
      </group>

      {/* Secondary logistics & customs route ring */}
      <group ref={ringB} rotation={[1.35, -0.45, 0.3]}>
        <mesh>
          <torusGeometry args={[3.0, 0.014, 12, 72]} />
          <meshStandardMaterial color="#38bdf8" emissive="#0284c7" emissiveIntensity={0.5} transparent opacity={0.38} />
        </mesh>
        {nodesB.map((angle, i) => (
          <mesh key={i} position={[Math.cos(angle) * 3.0, Math.sin(angle) * 3.0, 0]}>
            <octahedronGeometry args={[0.14, 0]} />
            <meshStandardMaterial color="#38bdf8" emissive="#38bdf8" emissiveIntensity={1.1} />
            {i === 1 && <object3D ref={(o) => o && (anchors[2] = o)} />}
          </mesh>
        ))}
      </group>
    </group>
  );
}

/* ------------------------------- scene ------------------------------- */

function Rig({ color, anchors, onProject }: { color: THREE.Color; anchors: THREE.Object3D[]; onProject: (p: { x: number; y: number }[]) => void }) {
  const g = useRef<THREE.Group>(null);
  const v = useMemo(() => new THREE.Vector3(), []);
  const { camera, size } = useThree();
  useFrame((_, dt) => {
    if (!g.current) return;
    const k = 1 - Math.exp(-dt * 3);
    g.current.rotation.y += (pointer.x * 0.3 - g.current.rotation.y) * k;
    g.current.rotation.x += (pointer.y * 0.15 - g.current.rotation.x) * k;
    onProject(
      [0, 1, 2].map((i) => {
        const a = anchors[i];
        if (!a) return { x: -999, y: -999 };
        a.getWorldPosition(v).project(camera);
        return { x: (v.x * 0.5 + 0.5) * size.width, y: (-v.y * 0.5 + 0.5) * size.height };
      }),
    );
  });
  return (
    <group ref={g} position={[0, 1.05, -0.5]} scale={0.85}>
      <SupplyChainCore color={color} anchors={anchors} />
    </group>
  );
}

export default function HeroScene({ kind, color, chips }: { kind: ProfileId; color: string; chips: HeroChip[] }) {
  const reduced = useReducedMotionPref();
  const wrap = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);
  const c = useMemo(() => new THREE.Color(color), [color]);
  const anchors = useMemo<THREE.Object3D[]>(() => [], [kind]); // eslint-disable-line react-hooks/exhaustive-deps
  const lines = useRef<(SVGLineElement | null)[]>([]);
  const dots = useRef<(SVGCircleElement | null)[]>([]);

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting));
    if (wrap.current) io.observe(wrap.current);
    return () => {
      window.removeEventListener('pointermove', onMove);
      io.disconnect();
    };
  }, []);

  const onProject = (pts: { x: number; y: number }[]) => {
    const el = wrap.current;
    if (!el) return;
    chips.forEach((ch, i) => {
      const p = pts[i];
      const line = lines.current[i];
      const dot = dots.current[i];
      if (!p || !line || !dot) return;
      const lx = (ch.x / 100) * el.clientWidth + (ch.align === 'left' ? 10 : -10);
      const ly = (ch.y / 100) * el.clientHeight;
      line.setAttribute('x1', String(lx));
      line.setAttribute('y1', String(ly));
      line.setAttribute('x2', String(p.x));
      line.setAttribute('y2', String(p.y));
      dot.setAttribute('cx', String(p.x));
      dot.setAttribute('cy', String(p.y));
    });
  };

  return (
    <div ref={wrap} className="pointer-events-none absolute inset-0">
      <Canvas
        frameloop={visible && !reduced ? 'always' : 'demand'}
        camera={{ fov: 40, position: [0, 0.4, 9] }}
        dpr={[1, 1.6]}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        style={{ position: 'absolute', inset: 0, zIndex: 0 }}
      >
        <ambientLight intensity={0.5} />
        <directionalLight position={[3, 4, 5]} intensity={1.8} />
        <pointLight position={[-3, 2, 3]} color={c} intensity={20} distance={12} />
        <Rig color={c} anchors={anchors} onProject={onProject} />
      </Canvas>
      {/* leader lines + chips (tablet and desktop) */}
      <div className="pointer-events-none absolute inset-0 z-20 hidden md:block">
        <svg className="absolute inset-0 h-full w-full overflow-visible">
          {chips.map((ch, i) => (
            <g key={ch.text}>
              <line ref={(el) => (lines.current[i] = el)} stroke={color} strokeWidth={1} strokeOpacity={0.75} strokeDasharray="3 4" />
              <circle ref={(el) => (dots.current[i] = el)} r={4} fill="none" stroke={color} strokeWidth={1.5} />
            </g>
          ))}
        </svg>
        {chips.map((ch) => (
          <div
            key={ch.text}
            className="glass absolute rounded-xl px-3.5 py-2.5 shadow-2xl"
            style={{ left: `${ch.x}%`, top: `${ch.y}%`, transform: `translate(${ch.align === 'left' ? '0' : '-100%'}, -50%)` }}
          >
            <p className="whitespace-nowrap text-sm font-semibold text-bone">{ch.text}</p>
            <p className="whitespace-nowrap text-[10px] font-semibold uppercase tracking-[0.18em]" style={{ color }}>
              {ch.sub}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
