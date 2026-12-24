import { useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

const _posTarget = new THREE.Vector3();
const _lookTarget = new THREE.Vector3();

function mapProgressToCurveU(progress, keyframes) {
  const count = keyframes.length;
  if (count <= 1) return 0;

  const clamped = THREE.MathUtils.clamp(progress, 0, 1);
  for (let i = 0; i < count - 1; i++) {
    const a = keyframes[i].progress;
    const b = keyframes[i + 1].progress;
    if (clamped <= b || i === count - 2) {
      const span = Math.max(0.0001, b - a);
      const localT = THREE.MathUtils.clamp((clamped - a) / span, 0, 1);
      return (i + localT) / (count - 1);
    }
  }
  return 1;
}

function sampleScalarProperty(progress, keyframes, getter) {
  const count = keyframes.length;
  if (count === 0) return 45;
  if (count === 1) return getter(keyframes[0]);

  const clamped = THREE.MathUtils.clamp(progress, 0, 1);
  for (let i = 0; i < count - 1; i++) {
    const a = keyframes[i].progress;
    const b = keyframes[i + 1].progress;
    if (clamped <= b || i === count - 2) {
      const span = Math.max(0.0001, b - a);
      const t = THREE.MathUtils.smoothstep((clamped - a) / span, 0, 1);
      return THREE.MathUtils.lerp(getter(keyframes[i]), getter(keyframes[i + 1]), t);
    }
  }
  return getter(keyframes[count - 1]);
}

export function CameraController({ keyframes, scrollProgressRef, dampedProgressRef }) {
  const { camera } = useThree();
  const initializedRef = useRef(false);

  const { positionCurve, lookAtCurve } = useMemo(() => {
    const posPoints = keyframes.map((kf) => new THREE.Vector3(...kf.position));
    const lookPoints = keyframes.map((kf) => new THREE.Vector3(...kf.lookAt));
    return {
      positionCurve: new THREE.CatmullRomCurve3(posPoints, false, 'centripetal', 0.45),
      lookAtCurve: new THREE.CatmullRomCurve3(lookPoints, false, 'centripetal', 0.45),
    };
  }, [keyframes]);

  useFrame((_, delta) => {
    const targetProgress = THREE.MathUtils.clamp(scrollProgressRef.current, 0, 1);

    if (!initializedRef.current) {
      dampedProgressRef.current = targetProgress;
      initializedRef.current = true;
    } else {
      const diff = Math.abs(targetProgress - dampedProgressRef.current);
      if (diff < 0.00005) {
        dampedProgressRef.current = targetProgress;
      } else {
        dampedProgressRef.current = THREE.MathUtils.damp(
          dampedProgressRef.current,
          targetProgress,
          12,
          Math.min(delta, 0.05)
        );
      }
    }

    const p = dampedProgressRef.current;
    const u = mapProgressToCurveU(p, keyframes);

    positionCurve.getPoint(u, _posTarget);
    lookAtCurve.getPoint(u, _lookTarget);

    camera.position.copy(_posTarget);
    camera.lookAt(_lookTarget);

    const roll = sampleScalarProperty(p, keyframes, (kf) => kf.roll ?? 0);
    if (Math.abs(roll) > 0.0001) {
      camera.rotateZ(roll);
    }

    if (camera instanceof THREE.PerspectiveCamera) {
      const nextFov = sampleScalarProperty(p, keyframes, (kf) => kf.fov);
      if (Math.abs(camera.fov - nextFov) > 0.05) {
        camera.fov = nextFov;
        camera.updateProjectionMatrix();
      }
    }
  });

  return null;
}
