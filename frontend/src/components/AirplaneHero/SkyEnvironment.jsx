import { useEffect, useMemo } from 'react';
import * as THREE from 'three';
import { SKY_PRESETS } from './hero.config.js';

export function SkyEnvironment({ preset, sunPosition }) {
  const palette = SKY_PRESETS[preset];

  const skyMaterial = useMemo(() => {
    const sunDir = new THREE.Vector3(...sunPosition).normalize();
    return new THREE.ShaderMaterial({
      side: THREE.BackSide,
      depthWrite: false,
      uniforms: {
        uZenithColor: { value: new THREE.Color(palette.zenith) },
        uMidColor: { value: new THREE.Color(palette.midSky) },
        uHorizonColor: { value: new THREE.Color(palette.horizon) },
        uSunGlowColor: { value: new THREE.Color(palette.sunGlow) },
        uSunDirection: { value: sunDir },
      },
      vertexShader: `
        varying vec3 vWorldDir;
        void main() {
          vec4 worldPos = modelMatrix * vec4(position, 1.0);
          vWorldDir = normalize(worldPos.xyz);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform vec3 uZenithColor;
        uniform vec3 uMidColor;
        uniform vec3 uHorizonColor;
        uniform vec3 uSunGlowColor;
        uniform vec3 uSunDirection;
        varying vec3 vWorldDir;

        void main() {
          vec3 dir = normalize(vWorldDir);
          float h = clamp(dir.y, -0.35, 1.0);

          // Smooth altitude sky gradient
          float lowerMix = smoothstep(-0.18, 0.18, h);
          float upperMix = smoothstep(0.14, 0.78, h);
          vec3 sky = mix(uHorizonColor, uMidColor, lowerMix);
          sky = mix(sky, uZenithColor, upperMix);

          // Atmospheric sun disc & golden horizon scatter
          float sunDot = max(dot(dir, normalize(uSunDirection)), 0.0);
          float sunHalo = pow(sunDot, 10.0) * 0.35;
          float sunCore = pow(sunDot, 180.0) * 0.95;
          float horizonHaze = pow(1.0 - abs(dir.y), 6.0) * 0.18;

          sky += uSunGlowColor * (sunHalo + sunCore);
          sky = mix(sky, uHorizonColor * 1.06, clamp(horizonHaze, 0.0, 0.35));

          gl_FragColor = vec4(sky, 1.0);
        }
      `,
    });
  }, [palette.horizon, palette.midSky, palette.sunGlow, palette.zenith, sunPosition]);

  useEffect(() => {
    return () => {
      skyMaterial.dispose();
    };
  }, [skyMaterial]);

  return (
    <mesh name="AtmosphericSkyDome" frustumCulled={false} renderOrder={-10}>
      <sphereGeometry args={[280, 48, 32]} />
      <primitive object={skyMaterial} attach="material" />
    </mesh>
  );
}
