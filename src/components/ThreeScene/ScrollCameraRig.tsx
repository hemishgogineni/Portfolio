import { useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { scrollState } from '../../animations/scrollStore';
import { introState } from '../ParticleIntro/introStore';

interface ScrollCameraRigProps {
  prefersReducedMotion: boolean;
}

const CAMERA_KEYFRAMES = [
  new THREE.Vector3(0, 0.0, 7.8),       // Home (Particle typography)
  new THREE.Vector3(1.5, -3.4, -0.4),   // About (Abstract architectural forms)
  new THREE.Vector3(-1.7, -6.2, -7.8),  // Projects (Structured showcase planes)
  new THREE.Vector3(1.9, -10.1, -16.8), // Experience (Metallic columns)
  new THREE.Vector3(-1.3, -13.9, -25.6),// Research (Federated constellation)
  new THREE.Vector3(1.1, -17.4, -34.2), // Skills & Certifications
  new THREE.Vector3(-0.7, -20.6, -42.8),// Photography (Dark gallery aperture)
  new THREE.Vector3(0.0, -23.4, -52.2), // Contact (Single illuminated core)
];

const TARGET_KEYFRAMES = [
  new THREE.Vector3(0, 0.1, 0.0),
  new THREE.Vector3(0.3, -4.3, -7.4),
  new THREE.Vector3(0.0, -6.7, -14.8),
  new THREE.Vector3(0.0, -10.7, -23.8),
  new THREE.Vector3(0.0, -14.2, -32.2),
  new THREE.Vector3(0.0, -17.8, -40.6),
  new THREE.Vector3(0.0, -20.9, -49.2),
  new THREE.Vector3(0.0, -23.5, -59.2),
];

export function ScrollCameraRig({ prefersReducedMotion }: ScrollCameraRigProps) {
  const { camera } = useThree();

  const { camCurve, targetCurve } = useMemo(() => {
    return {
      camCurve: new THREE.CatmullRomCurve3(CAMERA_KEYFRAMES, false, 'catmullrom', 0.4),
      targetCurve: new THREE.CatmullRomCurve3(TARGET_KEYFRAMES, false, 'catmullrom', 0.4),
    };
  }, []);

  const currentCam = useRef(new THREE.Vector3(0, 0, 7.8));
  const currentTarget = useRef(new THREE.Vector3(0, 0.15, 0));
  const tempCam = useMemo(() => new THREE.Vector3(), []);
  const tempTarget = useMemo(() => new THREE.Vector3(), []);

  useFrame((_, rawDelta) => {
    const dt = Math.min(rawDelta, 0.05);
    const p = Math.min(1, Math.max(0, scrollState.progress));

    camCurve.getPointAt(p, tempCam);
    targetCurve.getPointAt(p, tempTarget);

    // Subtle Frame 7 camera reveal offset on Hero
    if (p < 0.08 && introState.settled) {
      tempCam.z -= 0.45 * (1 - p / 0.08);
      tempTarget.y += 0.25 * (1 - p / 0.08);
    }

    // Subtle pointer parallax
    if (!prefersReducedMotion) {
      tempCam.x += scrollState.pointerX * 0.34;
      tempCam.y += scrollState.pointerY * 0.22;
    }

    const damp = prefersReducedMotion ? 1 : 1 - Math.exp(-5.2 * dt);
    currentCam.current.lerp(tempCam, damp);
    currentTarget.current.lerp(tempTarget, damp);

    camera.position.copy(currentCam.current);
    camera.lookAt(currentTarget.current);
  });

  return null;
}
