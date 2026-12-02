import { Component, type ErrorInfo, type ReactNode } from 'react';
import { Canvas } from '@react-three/fiber';
import { Environment, Lightformer } from '@react-three/drei';
import { useDeviceCapabilities } from '../../hooks/useDeviceCapabilities';
import { useWebGLSupport } from '../../hooks/useWebGLSupport';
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
          'radial-gradient(circle at 65% 24%, rgba(255, 104, 69, 0.08) 0%, rgba(23, 100, 95, 0.05) 45%, #F3EEE8 82%)',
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

  const maxDpr = particleTier === 'high' ? 1.45 : particleTier === 'medium' ? 1.25 : 1.05;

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
          <color attach="background" args={['#F3EEE8']} />
          <fog attach="fog" args={['#F3EEE8', 11, 36]} />

          {/* Warm Ivory, Deep Teal Green & Coral Orange Studio Lighting */}
          <ambientLight intensity={0.88} color="#F3EEE8" />
          <directionalLight position={[6, 8, 6]} intensity={1.7} color="#FFFFFF" />
          <directionalLight position={[-6, -4, -3]} intensity={0.85} color="#FF6845" />

          {/* Procedural Light Studio Reflections */}
          <Environment resolution={96} frames={1}>
            <Lightformer
              form="rect"
              intensity={2.4}
              color="#FFFFFF"
              scale={[10, 2, 1]}
              position={[0, 6, -4]}
              rotation={[Math.PI / 3, 0, 0]}
            />
            <Lightformer
              form="rect"
              intensity={1.9}
              color="#17645F"
              scale={[9, 5, 1]}
              position={[-6, 0, 2]}
              rotation={[0, Math.PI / 2, 0]}
            />
            <Lightformer
              form="ring"
              intensity={1.7}
              color="#FF6845"
              scale={5}
              position={[5, -3, -2]}
              rotation={[0, -Math.PI / 3, 0]}
            />
          </Environment>

          <ScrollCameraRig prefersReducedMotion={prefersReducedMotion} />
          <SpatialMonuments
            prefersReducedMotion={prefersReducedMotion}
            isLowTier={particleTier === 'low'}
          />
        </Canvas>
      </div>
    </WebGLErrorBoundary>
  );
}
