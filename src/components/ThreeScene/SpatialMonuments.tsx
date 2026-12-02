import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Line } from '@react-three/drei';
import * as THREE from 'three';
import { scrollState } from '../../animations/scrollStore';

interface SpatialMonumentsProps {
  prefersReducedMotion: boolean;
  isLowTier: boolean;
}

export function SpatialMonuments({ prefersReducedMotion, isLowTier }: SpatialMonumentsProps) {
  const aboutGroupRef = useRef<THREE.Group>(null);
  const projectsGroupRef = useRef<THREE.Group>(null);
  const experienceGroupRef = useRef<THREE.Group>(null);
  const researchGroupRef = useRef<THREE.Group>(null);
  const photographyGroupRef = useRef<THREE.Group>(null);
  const contactCoreRef = useRef<THREE.Group>(null);

  const obsidianMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#171717',
        metalness: 0.9,
        roughness: 0.24,
      }),
    []
  );

  const chromeMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#B8C9C0',
        metalness: 0.96,
        roughness: 0.14,
      }),
    []
  );

  const glassMetalMaterial = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: '#0D261B',
        metalness: 0.22,
        roughness: 0.12,
        transmission: 0.45,
        transparent: true,
        opacity: 0.65,
        reflectivity: 0.95,
      }),
    []
  );

  // Federated Learning scientific nodal network geometry for Research section
  const { researchNodes, researchEdges } = useMemo(() => {
    const nodes: [number, number, number][] = [
      [0, 0, 0],
      [-2.1, 1.0, -0.6],
      [2.2, 0.8, -0.8],
      [-1.5, -1.3, 0.7],
      [1.8, -1.1, 0.5],
      [0.1, 1.9, -1.1],
      [-2.6, -0.2, -1.6],
      [2.5, -0.4, -1.4],
    ];
    const edges: [[number, number, number], [number, number, number]][] = [];
    for (let i = 1; i < nodes.length; i++) {
      edges.push([nodes[0], nodes[i]]);
    }
    edges.push([nodes[1], nodes[5]], [nodes[5], nodes[2]], [nodes[3], nodes[4]], [nodes[1], nodes[6]], [nodes[2], nodes[7]]);
    return { researchNodes: nodes, researchEdges: edges };
  }, []);

  useFrame((state, rawDelta) => {
    if (prefersReducedMotion) return;
    const t = state.clock.elapsedTime;
    const dt = Math.min(rawDelta, 0.05);
    const scrollPhase = scrollState.progress * Math.PI * 2;

    if (aboutGroupRef.current) {
      aboutGroupRef.current.rotation.y = Math.sin(t * 0.2) * 0.18 + scrollPhase * 0.85;
      aboutGroupRef.current.rotation.x = Math.cos(t * 0.15) * 0.08 + scrollPhase * 0.25;
    }

    if (projectsGroupRef.current) {
      projectsGroupRef.current.rotation.z = Math.sin(t * 0.14) * 0.06 + (scrollState.progress - 0.28) * 0.45;
      projectsGroupRef.current.rotation.y = (scrollState.progress - 0.28) * 0.7;
    }

    if (experienceGroupRef.current) {
      experienceGroupRef.current.rotation.y = Math.sin(t * 0.12) * 0.09 + scrollPhase * 0.4;
    }

    if (researchGroupRef.current) {
      researchGroupRef.current.rotation.y += dt * 0.14;
      researchGroupRef.current.rotation.z = scrollPhase * 0.5;
      researchGroupRef.current.rotation.x = Math.sin(t * 0.22) * 0.1 + (scrollState.progress - 0.55) * 0.5;
    }

    if (photographyGroupRef.current) {
      photographyGroupRef.current.rotation.z += dt * 0.05;
      photographyGroupRef.current.rotation.y = Math.sin(scrollPhase * 0.65) * 0.35;
    }

    if (contactCoreRef.current) {
      contactCoreRef.current.rotation.y += dt * 0.22;
      contactCoreRef.current.rotation.z = scrollPhase * 0.45;
      contactCoreRef.current.rotation.x = Math.sin(t * 0.35) * 0.16;
    }
  });

  return (
    <group>
      {/* ABOUT WAYPOINT: Floating abstract silver monoliths & gyroscope rings */}
      <group ref={aboutGroupRef} position={[0.4, -4.6, -7.8]}>
        <mesh material={chromeMaterial} position={[-2.2, 0.6, -1.2]} rotation={[0.4, 0.6, 0.2]}>
          <torusGeometry args={[1.45, 0.025, 16, isLowTier ? 48 : 96]} />
        </mesh>
        <mesh material={obsidianMaterial} position={[2.4, -0.4, -2.0]} rotation={[0.2, -0.5, 0.35]}>
          <boxGeometry args={[1.2, 3.4, 0.28]} />
        </mesh>
        <mesh material={glassMetalMaterial} position={[-1.4, -0.8, 0.2]} rotation={[0.5, 0.25, 0]}>
          <octahedronGeometry args={[0.72, 0]} />
        </mesh>
      </group>

      {/* PROJECTS WAYPOINT: Structured architectural display frames */}
      <group ref={projectsGroupRef} position={[0, -6.7, -15.0]}>
        {[-2.8, 0, 2.8].map((x, idx) => (
          <group key={x} position={[x, (idx - 1) * 0.45, -idx * 1.1]} rotation={[0.08, -x * 0.12, 0]}>
            <mesh material={obsidianMaterial}>
              <boxGeometry args={[2.1, 2.8, 0.08]} />
            </mesh>
            <mesh material={chromeMaterial} position={[0, 0, 0.05]}>
              <torusGeometry args={[0.85, 0.015, 12, isLowTier ? 36 : 72]} />
            </mesh>
          </group>
        ))}
      </group>

      {/* EXPERIENCE WAYPOINT: Architectural metallic chrono-columns */}
      <group ref={experienceGroupRef} position={[0, -10.8, -24.2]}>
        {[-3.1, -1.35, 1.35, 3.1].map((x, idx) => (
          <mesh
            key={x}
            material={idx % 2 === 0 ? obsidianMaterial : chromeMaterial}
            position={[x, idx % 2 === 0 ? 0.3 : -0.4, -Math.abs(x) * 0.65]}
            rotation={[0, x * 0.15, 0]}
          >
            <boxGeometry args={[0.35, 5.2, 0.35]} />
          </mesh>
        ))}
        <mesh material={chromeMaterial} position={[0, 0, -1.5]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[2.6, 0.018, 12, isLowTier ? 48 : 96]} />
        </mesh>
      </group>

      {/* RESEARCH WAYPOINT: Federated Learning & Spatial Computing nodal constellation */}
      <group ref={researchGroupRef} position={[0, -14.2, -32.4]}>
        <mesh material={chromeMaterial}>
          <icosahedronGeometry args={[0.58, 1]} />
        </mesh>
        <mesh material={chromeMaterial} rotation={[0.9, 0.3, 0]}>
          <torusGeometry args={[2.35, 0.014, 12, isLowTier ? 48 : 96]} />
        </mesh>
        <mesh material={chromeMaterial} rotation={[-0.7, 0.6, 0.4]}>
          <torusGeometry args={[3.1, 0.012, 12, isLowTier ? 48 : 96]} />
        </mesh>
        {researchNodes.slice(1).map((pos, idx) => (
          <mesh key={idx} position={pos} material={idx % 2 === 0 ? chromeMaterial : obsidianMaterial}>
            <icosahedronGeometry args={[0.2, 0]} />
          </mesh>
        ))}
        {researchEdges.map(([a, b], idx) => (
          <Line
            key={idx}
            points={[a, b]}
            color={idx % 2 === 0 ? '#9EC0AE' : '#A31C1B'}
            transparent
            opacity={0.45}
            lineWidth={1}
          />
        ))}
      </group>

      {/* SKILLS & CERTIFICATIONS WAYPOINT: Harmonic faceted lattice */}
      <group position={[0, -17.8, -40.8]}>
        {[-2.4, -0.8, 0.8, 2.4].map((x, idx) => (
          <mesh
            key={x}
            position={[x, Math.sin(idx) * 0.7, -idx * 0.5]}
            rotation={[0.45, idx * 0.4, 0.2]}
            material={obsidianMaterial}
          >
            <dodecahedronGeometry args={[0.52, 0]} />
          </mesh>
        ))}
      </group>

      {/* PHOTOGRAPHY WAYPOINT: Cinematic dark gallery aperture rings */}
      <group ref={photographyGroupRef} position={[0, -20.9, -49.4]}>
        {[1.8, 2.6, 3.5].map((r, idx) => (
          <mesh
            key={r}
            position={[0, 0, -idx * 0.7]}
            material={idx === 1 ? chromeMaterial : obsidianMaterial}
          >
            <torusGeometry args={[r, 0.032 - idx * 0.006, 16, isLowTier ? 48 : 96]} />
          </mesh>
        ))}
      </group>

      {/* CONTACT WAYPOINT: Dual-tone Forest Emerald & Crimson Red focal core */}
      <group ref={contactCoreRef} position={[0, -23.5, -59.2]}>
        <pointLight color="#A31C1B" intensity={4.0} distance={16} decay={2} position={[1.4, 0.9, 2.4]} />
        <pointLight color="#3C7A5D" intensity={3.4} distance={15} decay={2} position={[-1.4, -0.6, 2.2]} />
        <mesh material={chromeMaterial}>
          <torusKnotGeometry args={[1.05, 0.24, isLowTier ? 64 : 128, isLowTier ? 16 : 28]} />
        </mesh>
        <mesh material={chromeMaterial} rotation={[Math.PI / 2.4, 0.3, 0]}>
          <torusGeometry args={[2.05, 0.014, 12, isLowTier ? 48 : 96]} />
        </mesh>
      </group>
    </group>
  );
}
