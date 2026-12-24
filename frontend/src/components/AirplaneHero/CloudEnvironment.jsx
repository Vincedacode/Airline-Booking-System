import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { createCloudPuffTexture } from './proceduralTextures.js';

function seededRandom(seed) {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
}

const _dummy = new THREE.Object3D();
const _baseColor = new THREE.Color();
const _highlightColor = new THREE.Color();
const _tempColor = new THREE.Color();

export function CloudEnvironment({ config, scrollProgressRef }) {
  const instancedRef = useRef(null);
  const deckMeshRef = useRef(null);

  const cloudTexture = useMemo(() => createCloudPuffTexture(), []);

  // Build deterministic cloud cluster puffs (both dense lower cumulus deck & mid-altitude wisps)
  const puffs = useMemo(() => {
    if (!config.enabled) return [];
    const list = [];
    const totalClusters = Math.max(12, config.clusterCount);

    for (let c = 0; c < totalClusters; c++) {
      const r1 = seededRandom(c * 3.1 + 1);
      const r2 = seededRandom(c * 7.3 + 2);
      const r3 = seededRandom(c * 11.7 + 3);
      const r4 = seededRandom(c * 17.9 + 4);

      const isHighWisp = c % 4 === 0;
      const cx = (r1 - 0.5) * 145;
      const cz = (r2 - 0.5) * 165 - 12;
      const cy = isHighWisp
        ? config.deckAltitude + 5.5 + r3 * 14
        : config.deckAltitude - 1.5 + r3 * 4.2;

      // Avoid placing clouds directly inside the cabin or blocking the hero window entry lane
      const nearHeroLane = Math.abs(cx) < 16 && Math.abs(cz) < 18 && cy > -5.5;
      const adjustedY = nearHeroLane ? config.deckAltitude - 2.2 : cy;

      const puffsInCluster = isHighWisp ? 3 : 5;
      for (let p = 0; p < puffsInCluster; p++) {
        const pr1 = seededRandom(c * 31 + p * 5 + 1);
        const pr2 = seededRandom(c * 37 + p * 9 + 2);
        const pr3 = seededRandom(c * 41 + p * 13 + 3);

        const spread = isHighWisp ? 7.5 : 5.4;
        const baseScale = isHighWisp ? 14 + r4 * 11 : 12 + r4 * 12;

        list.push({
          x: cx + (pr1 - 0.5) * spread * 2,
          y: adjustedY + (pr2 - 0.5) * 1.9,
          z: cz + (pr3 - 0.5) * spread * 1.8,
          scaleX: baseScale * (0.9 + pr1 * 0.65),
          scaleY: baseScale * (0.48 + pr2 * 0.25),
          rotation: (pr3 - 0.5) * 0.5,
          parallax: isHighWisp ? 1.25 : 0.85,
          tint: 0.35 + pr2 * 0.65,
        });
      }
    }
    return list;
  }, [config.clusterCount, config.deckAltitude, config.enabled]);

  // Continuous distant cloud blanket plane below the deck for seamless horizon depth
  const cloudFloorMaterial = useMemo(() => {
    return new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      uniforms: {
        uColorTop: { value: new THREE.Color(config.cloudHighlightColor) },
        uColorShadow: { value: new THREE.Color('#b6cce4') },
        uScrollOffset: { value: 0 },
      },
      vertexShader: `
        varying vec2 vUv;
        varying float vDist;
        void main() {
          vUv = uv;
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          vDist = length(mv.xyz);
          gl_Position = projectionMatrix * mv;
        }
      `,
      fragmentShader: `
        uniform vec3 uColorTop;
        uniform vec3 uColorShadow;
        uniform float uScrollOffset;
        varying vec2 vUv;
        varying float vDist;

        float hash(vec2 p) {
          return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
        }
        float noise(vec2 p) {
          vec2 i = floor(p);
          vec2 f = fract(p);
          vec2 u = f * f * (3.0 - 2.0 * f);
          return mix(
            mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
            mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
            u.y
          );
        }
        float fbm(vec2 p) {
          float v = 0.0;
          float a = 0.5;
          for (int i = 0; i < 4; i++) {
            v += a * noise(p);
            p *= 2.03;
            a *= 0.5;
          }
          return v;
        }

        void main() {
          vec2 uv = (vUv - 0.5) * 14.0 + vec2(0.0, uScrollOffset * 0.45);
          float n = fbm(uv);
          float billow = smoothstep(0.28, 0.78, n);
          vec3 col = mix(uColorShadow, uColorTop, billow);
          float radialFade = 1.0 - smoothstep(0.22, 0.49, length(vUv - 0.5));
          float alpha = billow * radialFade * 0.88;
          gl_FragColor = vec4(col, alpha);
        }
      `,
    });
  }, [config.cloudHighlightColor]);

  useEffect(() => {
    const mesh = instancedRef.current;
    if (!mesh || puffs.length === 0) return;

    _baseColor.set(config.cloudColor);
    _highlightColor.set(config.cloudHighlightColor);

    for (let i = 0; i < puffs.length; i++) {
      _tempColor.copy(_baseColor).lerp(_highlightColor, puffs[i].tint);
      mesh.setColorAt(i, _tempColor);
    }
    if (mesh.instanceColor) {
      mesh.instanceColor.needsUpdate = true;
    }
  }, [config.cloudColor, config.cloudHighlightColor, puffs]);

  useEffect(() => {
    return () => {
      cloudTexture.dispose();
      cloudFloorMaterial.dispose();
    };
  }, [cloudTexture, cloudFloorMaterial]);

  // Deterministically update cloud positions strictly from scrollProgressRef
  useFrame(({ camera }) => {
    const progress = scrollProgressRef.current;
    cloudFloorMaterial.uniforms.uScrollOffset.value = progress * 3.5;

    const mesh = instancedRef.current;
    if (!mesh || puffs.length === 0) return;

    const drift = progress * config.scrollDriftDistance;
    for (let i = 0; i < puffs.length; i++) {
      const p = puffs[i];
      // Wrap clouds deterministically along Z so scrolling up/down is 100% reversible
      const zSpan = 165;
      const shiftedZ =
        ((((p.z - drift * p.parallax + zSpan * 0.5) % zSpan) + zSpan) % zSpan) -
        zSpan * 0.5 -
        12;

      _dummy.position.set(p.x, p.y, shiftedZ);
      // Soft billboard orientation toward camera while keeping upright horizon stability
      _dummy.quaternion.copy(camera.quaternion);
      _dummy.rotateZ(p.rotation);
      _dummy.scale.set(p.scaleX, p.scaleY, 1);
      _dummy.updateMatrix();
      mesh.setMatrixAt(i, _dummy.matrix);
    }
    mesh.instanceMatrix.needsUpdate = true;
  });

  if (!config.enabled) {
    return null;
  }

  return (
    <group name="CloudEnvironmentGroup">
      {/* Continuous atmospheric cloud sea beneath the flight path */}
      <mesh
        ref={deckMeshRef}
        position={[0, config.deckAltitude - 3.6, -15]}
        rotation={[-Math.PI / 2, 0, 0]}
        renderOrder={-4}
      >
        <planeGeometry args={[340, 340, 1, 1]} />
        <primitive object={cloudFloorMaterial} attach="material" />
      </mesh>

      {/* Instanced volumetric cumulus cloud puffs */}
      <instancedMesh
        ref={instancedRef}
        args={[undefined, undefined, puffs.length]}
        frustumCulled={false}
        renderOrder={-2}
      >
        <planeGeometry args={[1, 1]} />
        <meshBasicMaterial
          map={cloudTexture}
          transparent
          depthWrite={false}
          opacity={0.84}
        />
      </instancedMesh>
    </group>
  );
}
