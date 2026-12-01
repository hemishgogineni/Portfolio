import { useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { scrollState } from '../../animations/scrollStore';
import { particleNameFragmentShader, particleNameVertexShader } from '../../shaders/particleShaders';
import { introState } from './introStore';

interface ParticleTypographyProps {
  particleTier: 'high' | 'medium' | 'low';
  prefersReducedMotion: boolean;
}

function easeOutCubic(x: number): number {
  return 1 - Math.pow(1 - Math.min(1, Math.max(0, x)), 3);
}

function easeInOutCubic(x: number): number {
  const t = Math.min(1, Math.max(0, x));
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function mulberry32(seed: number) {
  let t = seed;
  return () => {
    t += 0x6d2b79f5;
    let r = Math.imul(t ^ (t >>> 15), 1 | t);
    r ^= r + Math.imul(r ^ (r >>> 7), 61 | r);
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
}

export function ParticleTypography({
  particleTier,
  prefersReducedMotion,
}: ParticleTypographyProps) {
  const pointsRef = useRef<THREE.Points>(null);
  const { viewport, size } = useThree();
  const lastPulseRef = useRef(introState.pulseCount);
  const lastReplayRef = useRef(introState.replayCount);
  const localBuildTimeRef = useRef(introState.settled ? 2.5 : 0);

  const count = particleTier === 'high' ? 1800 : particleTier === 'medium' ? 1150 : 620;

  const cloud = useMemo(() => {
    const rand = mulberry32(20261202);
    const targets = new Float32Array(count * 3);
    const origins = new Float32Array(count * 3);
    const seeds = new Float32Array(count);
    const sizes = new Float32Array(count);
    const opacities = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      const seed = rand();
      seeds[i] = seed;

      const angle = rand() * Math.PI * 2;
      const rx = 0.28 + rand() * 0.54;
      const ry = (rand() - 0.5) * 0.52;

      targets[i3] = Math.cos(angle) * rx;
      targets[i3 + 1] = Math.sin(angle) * rx * 0.45 + ry * 0.35;
      targets[i3 + 2] = -0.08 - rand() * 0.35;

      origins[i3] = (rand() - 0.5) * 0.08;
      origins[i3 + 1] = (rand() - 0.5) * 0.05;
      origins[i3 + 2] = -0.35;

      sizes[i] = 1.4 + rand() * 1.5;
      opacities[i] = 0.26 + rand() * 0.42;
    }

    return { targets, origins, seeds, sizes, opacities };
  }, [count]);

  const isCompactViewport = viewport.width < 5.2;
  const worldScale = isCompactViewport
    ? Math.min(viewport.width * 0.85, 4.0)
    : Math.min(viewport.width * 0.74, 8.2);

  const sim = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const velocities = new Float32Array(count * 3);
    const energies = new Float32Array(count);
    const initScale = 7.4;

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      const src = introState.settled || prefersReducedMotion ? cloud.targets : cloud.origins;
      positions[i3] = src[i3] * initScale;
      positions[i3 + 1] = src[i3 + 1] * initScale;
      positions[i3 + 2] = src[i3 + 2] * initScale;
    }

    return { positions, velocities, energies };
  }, [cloud, count, prefersReducedMotion]);

  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(sim.positions, 3));
    geo.setAttribute('aSize', new THREE.BufferAttribute(cloud.sizes, 1));
    geo.setAttribute('aSeed', new THREE.BufferAttribute(cloud.seeds, 1));
    geo.setAttribute('aOpacity', new THREE.BufferAttribute(cloud.opacities, 1));
    geo.setAttribute('aEnergy', new THREE.BufferAttribute(sim.energies, 1));
    return geo;
  }, [cloud, sim]);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uPixelRatio: { value: Math.min(window.devicePixelRatio || 1, 2) },
      uReveal: { value: introState.settled ? 1 : 0 },
      uScrollFade: { value: 1 },
    }),
    []
  );

  useEffect(() => {
    uniforms.uPixelRatio.value =
      Math.min(window.devicePixelRatio || 1, 2) * (viewport.width < 5.2 ? 0.82 : 1);
  }, [size.width, size.height, uniforms, viewport.width]);

  useEffect(() => {
    return () => {
      geometry.dispose();
    };
  }, [geometry]);

  useFrame((state, rawDelta) => {
    const dt = Math.min(rawDelta, 0.045);
    const time = state.clock.elapsedTime;
    uniforms.uTime.value = time;

    if (introState.replayCount !== lastReplayRef.current) {
      lastReplayRef.current = introState.replayCount;
      localBuildTimeRef.current = 0;
      for (let i = 0; i < count; i++) {
        const i3 = i * 3;
        sim.positions[i3] = cloud.origins[i3] * worldScale;
        sim.positions[i3 + 1] = cloud.origins[i3 + 1] * worldScale;
        sim.positions[i3 + 2] = cloud.origins[i3 + 2] * worldScale;
        sim.velocities[i3] = 0;
        sim.velocities[i3 + 1] = 0;
        sim.velocities[i3 + 2] = 0;
        sim.energies[i] = 0;
      }
    }

    localBuildTimeRef.current += dt;
    const t = introState.settled ? 2.5 : localBuildTimeRef.current;
    uniforms.uReveal.value = prefersReducedMotion ? 1 : easeOutCubic((t - 0.1) / 0.7);
    const scrollFade = 1 - easeInOutCubic((scrollState.progress - 0.06) / 0.14);
    uniforms.uScrollFade.value = Math.max(0.06, scrollFade);

    if (pointsRef.current && !prefersReducedMotion) {
      const targetRotY = scrollState.pointerX * 0.065;
      const targetRotX = -scrollState.pointerY * 0.04;
      pointsRef.current.rotation.y += (targetRotY - pointsRef.current.rotation.y) * 0.06;
      pointsRef.current.rotation.x += (targetRotX - pointsRef.current.rotation.x) * 0.06;
    }

    const hasNewPulse = introState.pulseCount !== lastPulseRef.current;
    let pulseWorldX = 0;
    let pulseWorldY = 0;
    if (hasNewPulse) {
      lastPulseRef.current = introState.pulseCount;
      pulseWorldX = (introState.pulseWorldX * viewport.width) / 2;
      pulseWorldY = (introState.pulseWorldY * viewport.height) / 2;
    }

    const cursorWorldX = (scrollState.pointerX * viewport.width) / 2;
    const cursorWorldY = (scrollState.pointerY * viewport.height) / 2;

    const posAttr = geometry.getAttribute('position') as THREE.BufferAttribute;
    const energyAttr = geometry.getAttribute('aEnergy') as THREE.BufferAttribute;
    const pos = sim.positions;
    const vel = sim.velocities;
    const eng = sim.energies;
    const targets = cloud.targets;
    const origins = cloud.origins;
    const seeds = cloud.seeds;

    const repelRadius = isCompactViewport ? 1.15 : 1.3;
    const repelRadiusSq = repelRadius * repelRadius;
    const pointerActive = scrollState.progress < 0.22;
    const buildExpand = prefersReducedMotion || introState.settled ? 1 : easeOutCubic((t - 0.2) / 1.1);

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      const seed = seeds[i];

      const tx = targets[i3] * worldScale;
      const ty = targets[i3 + 1] * worldScale;
      const tz = targets[i3 + 2] * worldScale;

      const ox = origins[i3] * worldScale;
      const oy = origins[i3 + 1] * worldScale;
      const oz = origins[i3 + 2] * worldScale;

      let desiredX = ox + (tx - ox) * buildExpand;
      let desiredY = oy + (ty - oy) * buildExpand;
      let desiredZ = oz + (tz - oz) * buildExpand;

      if (!prefersReducedMotion) {
        desiredX += Math.sin(time * 0.45 + seed * 18.0) * 0.16;
        desiredY += Math.cos(time * 0.38 + seed * 14.0) * 0.12;
        desiredZ += Math.sin(time * 0.52 + seed * 22.0) * 0.25;
      }

      if (hasNewPulse && !prefersReducedMotion) {
        const dx = pos[i3] - pulseWorldX;
        const dy = pos[i3 + 1] - pulseWorldY;
        const dist = Math.sqrt(dx * dx + dy * dy) + 0.01;
        const falloff = Math.max(0.4, 1.5 - dist * 0.14);
        const angle = seed * Math.PI * 2;
        const blast = (4.2 + seed * 5.0) * falloff;

        vel[i3] += (dx / dist) * blast + Math.cos(angle) * 1.1;
        vel[i3 + 1] += (dy / dist) * blast + Math.sin(angle) * 1.1;
        vel[i3 + 2] += (seed - 0.45) * 6.0 * falloff;
        eng[i] = Math.min(1, eng[i] + 0.95 * falloff);
      }

      if (pointerActive && !prefersReducedMotion) {
        const dx = pos[i3] - cursorWorldX;
        const dy = pos[i3 + 1] - cursorWorldY;
        const distSq = dx * dx + dy * dy;

        if (distSq < repelRadiusSq && distSq > 1e-5) {
          const dist = Math.sqrt(distSq);
          const force = Math.pow(1 - dist / repelRadius, 2);
          const push = force * dt * 15.0;

          vel[i3] += (dx / dist) * push;
          vel[i3 + 1] += (dy / dist) * push;
          vel[i3 + 2] += (seed - 0.5) * push * 1.5;
          eng[i] = Math.min(1, eng[i] + force * 0.55);
        }
      }

      const stiffness = 12.0;
      const damping = Math.pow(0.02, dt);

      vel[i3] = (vel[i3] + (desiredX - pos[i3]) * stiffness * dt) * damping;
      vel[i3 + 1] = (vel[i3 + 1] + (desiredY - pos[i3 + 1]) * stiffness * dt) * damping;
      vel[i3 + 2] = (vel[i3 + 2] + (desiredZ - pos[i3 + 2]) * stiffness * dt) * damping;

      pos[i3] += vel[i3] * (dt * 7.5);
      pos[i3 + 1] += vel[i3 + 1] * (dt * 7.5);
      pos[i3 + 2] += vel[i3 + 2] * (dt * 7.5);

      eng[i] = Math.max(0, eng[i] - dt * 1.2);
    }

    posAttr.needsUpdate = true;
    energyAttr.needsUpdate = true;
  });

  return (
    <points ref={pointsRef} geometry={geometry} frustumCulled={false}>
      <shaderMaterial
        vertexShader={particleNameVertexShader}
        fragmentShader={particleNameFragmentShader}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}
