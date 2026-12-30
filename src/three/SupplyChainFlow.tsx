import { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useReducedMotionPref } from '../hooks/useMedia';

export type ChainStageInput = { id: string; label: string };

const POSITIONS: [number, number, number][] = [
  [-4.2, 0.35, 0.2],
  [-2.5, -0.3, -0.2],
  [-0.85, 0.4, 0.15],
  [0.85, -0.3, -0.15],
  [2.5, 0.35, 0.2],
  [4.2, -0.25, 0],
];

function PipelineNodes({
  stages,
  activeIndex,
  onSelect,
  reduced,
}: {
  stages: ChainStageInput[];
  activeIndex: number;
  onSelect: (index: number) => void;
  reduced: boolean;
}) {
  const meshes = useRef<(THREE.Mesh | null)[]>([]);
  const curve = useMemo(
    () => new THREE.CatmullRomCurve3(POSITIONS.map(([x, y, z]) => new THREE.Vector3(x, y, z))),
    [],
  );
  const tubeGeo = useMemo(() => new THREE.TubeGeometry(curve, 64, 0.035, 8, false), [curve]);

  useFrame(({ clock }) => {
    if (reduced) return;
    const t = clock.elapsedTime;
    meshes.current.forEach((m, i) => {
      if (!m) return;
      const isActive = i === activeIndex;
      m.rotation.y = t * (isActive ? 0.9 : 0.35);
      const targetScale = isActive ? 1.28 + Math.sin(t * 2.5) * 0.05 : 1;
      m.scale.setScalar(targetScale);
    });
  });

  return (
    <group>
      <mesh geometry={tubeGeo}>
        <meshStandardMaterial color="#b68d40" emissive="#b68d40" emissiveIntensity={0.35} transparent opacity={0.55} />
      </mesh>
      {stages.map((stage, i) => {
        const isActive = i === activeIndex;
        const pos = POSITIONS[i];
        return (
          <group key={stage.id} position={pos}>
            <mesh
              ref={(el) => (meshes.current[i] = el)}
              onClick={(e) => {
                e.stopPropagation();
                onSelect(i);
              }}
              onPointerOver={() => {
                document.body.style.cursor = 'pointer';
              }}
              onPointerOut={() => {
                document.body.style.cursor = '';
              }}
            >
              <octahedronGeometry args={[0.42, 0]} />
              <meshStandardMaterial
                color={isActive ? '#d4af63' : '#1b2640'}
                emissive={isActive ? '#b68d40' : '#0d1322'}
                emissiveIntensity={isActive ? 0.95 : 0.4}
                metalness={0.45}
                roughness={0.25}
              />
            </mesh>
            <mesh rotation={[Math.PI / 2, 0, 0]}>
              <ringGeometry args={[0.54, 0.59, 32]} />
              <meshBasicMaterial color={isActive ? '#d4af63' : '#334155'} side={THREE.DoubleSide} transparent opacity={isActive ? 0.9 : 0.45} />
            </mesh>
          </group>
        );
      })}
    </group>
  );
}

export default function SupplyChainFlow({
  stages,
  activeIndex,
  onSelect,
}: {
  stages: ChainStageInput[];
  activeIndex: number;
  onSelect: (index: number) => void;
}) {
  const reduced = useReducedMotionPref();

  return (
    <div className="h-[240px] w-full sm:h-[280px]">
      <Canvas
        frameloop={reduced ? 'demand' : 'always'}
        camera={{ fov: 36, position: [0, 0.5, 8.6] }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.6} />
        <directionalLight position={[4, 5, 5]} intensity={1.6} />
        <pointLight position={[0, 1.5, 3]} color="#d4af63" intensity={12} distance={14} />
        <PipelineNodes stages={stages} activeIndex={activeIndex} onSelect={onSelect} reduced={reduced} />
      </Canvas>
    </div>
  );
}
