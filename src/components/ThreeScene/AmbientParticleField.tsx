import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { ambientDustFragmentShader, ambientDustVertexShader } from '../../shaders/particleShaders';

interface AmbientParticleFieldProps {
  particleTier: 'high' | 'medium' | 'low';
  prefersReducedMotion: boolean;
}

export function AmbientParticleField({
  particleTier,
  prefersReducedMotion,
}: AmbientParticleFieldProps) {
  const matRef = useRef<THREE.ShaderMaterial>(null);
  const count = particleTier === 'high' ? 1400 : particleTier === 'medium' ? 850 : 420;

  const { geometry, uniforms } = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const sizes = new Float32Array(count);
    const seeds = new Float32Array(count);

    let seedState = 987654321;
    const rand = () => {
      seedState = (seedState * 1664525 + 1013904223) >>> 0;
      return seedState / 4294967296;
    };

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      const progressBand = rand();
      positions[i3] = (rand() - 0.5) * 26;
      positions[i3 + 1] = 5 - progressBand * 32 + (rand() - 0.5) * 8;
      positions[i3 + 2] = 4 - progressBand * 68 + (rand() - 0.5) * 8;

      sizes[i] = 1.0 + rand() * 2.2;
      seeds[i] = rand();
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));
    geo.setAttribute('aSeed', new THREE.BufferAttribute(seeds, 1));

    return {
      geometry: geo,
      uniforms: {
        uTime: { value: 0 },
        uPixelRatio: { value: Math.min(window.devicePixelRatio || 1, 2) },
      },
    };
  }, [count]);

  useFrame((state) => {
    if (matRef.current && !prefersReducedMotion) {
      matRef.current.uniforms.uTime.value = state.clock.elapsedTime;
    }
  });

  return (
    <points geometry={geometry} frustumCulled={false}>
      <shaderMaterial
        ref={matRef}
        vertexShader={ambientDustVertexShader}
        fragmentShader={ambientDustFragmentShader}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}
