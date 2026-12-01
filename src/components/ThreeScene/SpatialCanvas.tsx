import { Component, type ErrorInfo, type ReactNode } from 'react';
import { Canvas } from '@react-three/fiber';
import { Environment, Lightformer } from '@react-three/drei';
import { useDeviceCapabilities } from '../../hooks/useDeviceCapabilities';
import { useWebGLSupport } from '../../hooks/useWebGLSupport';
import { ParticleTypography } from '../ParticleIntro/ParticleTypography';
import { AmbientParticleField } from './AmbientParticleField';
import { ScrollCameraRig } from './ScrollCameraRig';
import { SpatialMonuments } from './SpatialMonuments';

interface ErrorBoundaryState {
  hasError: boolean;
}

class WebGLErrorBoundary extends Component<{ children: ReactNode; fallback: ReactNode }, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(_error: Error, _info: ErrorInfo) {
    // Gracefully fallback to atmospheric non-WebGL background
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

function SpatialFallbackBackdrop() {
  return (
    <div
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 'var(--z-webgl)',
        background:
          'radial-gradient(circle at 30% 24%, rgba(0, 2, 204, 0.22) 0%, rgba(191, 3, 47, 0.09) 42%, #01000C 78%)',
        pointerEvents: 'none',
      }}
    />
  );
}

export function SpatialCanvas() {
  const webglSupported = useWebGLSupport();
  const { particleTier, prefersReducedMotion } = useDeviceCapabilities();

  if (!webglSupported) {
    return <SpatialFallbackBackdrop />;
  }

  const maxDpr = particleTier === 'high' ? 1.75 : particleTier === 'medium' ? 1.4 : 1.15;

  return (
    <WebGLErrorBoundary fallback={<SpatialFallbackBackdrop />}>
      <div
        aria-hidden="true"
        style={{
          position: 'fixed',
          inset: 0,
          width: '100vw',
          height: '100vh',
          zIndex: 'var(--z-webgl)',
          pointerEvents: 'none',
        }}
      >
        <Canvas
          style={{ display: 'block', width: '100%', height: '100%' }}
          dpr={[1, maxDpr]}
          camera={{ position: [0, 0, 7.8], fov: 44, near: 0.1, far: 120 }}
          gl={{
            antialias: particleTier !== 'low',
            powerPreference: 'high-performance',
            alpha: false,
            stencil: false,
          }}
        >
          <color attach="background" args={['#01000C']} />
          <fog attach="fog" args={['#01000C', 10, 38]} />

          {/* Obsidian, Electric Cobalt Blue & Crimson Directional Lighting */}
          <ambientLight intensity={0.32} color="#3B52FF" />
          <directionalLight position={[6, 8, 6]} intensity={1.95} color="#EEF0FF" />
          <directionalLight position={[-6, -4, -3]} intensity={1.15} color="#BF032F" />

          {/* Procedural Metallic Studio Reflections (Zero External Assets) */}
          <Environment resolution={128} frames={1}>
            <Lightformer
              form="rect"
              intensity={2.8}
              color="#FFFFFF"
              scale={[10, 1.5, 1]}
              position={[0, 6, -4]}
              rotation={[Math.PI / 3, 0, 0]}
            />
            <Lightformer
              form="rect"
              intensity={2.4}
              color="#0002CC"
              scale={[9, 5, 1]}
              position={[-6, 0, 2]}
              rotation={[0, Math.PI / 2, 0]}
            />
            <Lightformer
              form="ring"
              intensity={1.9}
              color="#BF032F"
              scale={5}
              position={[5, -3, -2]}
              rotation={[0, -Math.PI / 3, 0]}
            />
          </Environment>

          <ScrollCameraRig prefersReducedMotion={prefersReducedMotion} />
          <ParticleTypography
            particleTier={particleTier}
            prefersReducedMotion={prefersReducedMotion}
          />
          <AmbientParticleField
            particleTier={particleTier}
            prefersReducedMotion={prefersReducedMotion}
          />
          <SpatialMonuments
            prefersReducedMotion={prefersReducedMotion}
            isLowTier={particleTier === 'low'}
          />
        </Canvas>
      </div>
    </WebGLErrorBoundary>
  );
}
