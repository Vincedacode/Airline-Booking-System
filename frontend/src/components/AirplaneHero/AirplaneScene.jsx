import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { AirplaneCabin } from './AirplaneCabin.jsx';
import { AirplaneModel } from './AirplaneModel.jsx';
import { CameraController } from './CameraController.jsx';
import { CloudEnvironment } from './CloudEnvironment.jsx';
import { SkyEnvironment } from './SkyEnvironment.jsx';
import { SKY_PRESETS } from './hero.config.js';

function detectSoftwareWebGL() {
  if (typeof document === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) ?? '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return false;
  }
}

function StudioEnvironmentAndFog({ fogColorHex, scrollProgressRef }) {
  const { gl, scene } = useThree();

  useEffect(() => {
    const pmremGenerator = new THREE.PMREMGenerator(gl);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    scene.environmentIntensity = 0.72;
    roomEnv.dispose();
    pmremGenerator.dispose();

    const fog = new THREE.FogExp2(fogColorHex, 0.0052);
    scene.fog = fog;

    return () => {
      envTarget.dispose();
      scene.environment = null;
      scene.fog = null;
    };
  }, [fogColorHex, gl, scene]);

  useFrame(() => {
    if (scene.fog instanceof THREE.FogExp2) {
      const p = scrollProgressRef.current;
      const insideFactor = THREE.MathUtils.smoothstep(p, 0.52, 0.76);
      scene.fog.density = THREE.MathUtils.lerp(0.0052, 0.0014, insideFactor);
    }
  });

  return null;
}

function SynchronizedAircraftAndLights({ config, scrollProgressRef, dampedProgressRef }) {
  const aircraftGroupRef = useRef(null);
  const sunLightRef = useRef(null);
  const hemiLightRef = useRef(null);
  const coveLightForeRef = useRef(null);
  const coveLightMidRef = useRef(null);
  const coveLightAftRef = useRef(null);
  const aisleFillRef = useRef(null);

  useFrame(() => {
    const p = dampedProgressRef.current;

    const levelFactor = 1 - THREE.MathUtils.smoothstep(p, 0.08, 0.44);
    if (aircraftGroupRef.current) {
      aircraftGroupRef.current.rotation.z = config.airplane.cruiseBankAngle * levelFactor;
      aircraftGroupRef.current.rotation.x = -config.airplane.cruisePitchAngle * levelFactor;
    }

    const cabinBlend = THREE.MathUtils.smoothstep(p, 0.48, 0.78);
    if (sunLightRef.current) {
      sunLightRef.current.intensity = THREE.MathUtils.lerp(
        config.lighting.exterior.sunIntensity,
        config.lighting.exterior.sunIntensity * 0.62,
        cabinBlend
      );
    }
    if (hemiLightRef.current) {
      hemiLightRef.current.intensity = THREE.MathUtils.lerp(
        config.lighting.exterior.hemisphereIntensity,
        0.55,
        cabinBlend
      );
    }

    const coveScale = THREE.MathUtils.lerp(0.65, 1.0, cabinBlend);
    if (coveLightForeRef.current) {
      coveLightForeRef.current.intensity = config.lighting.interior.coveIntensity * coveScale;
    }
    if (coveLightMidRef.current) {
      coveLightMidRef.current.intensity = config.lighting.interior.coveIntensity * 1.15 * coveScale;
    }
    if (coveLightAftRef.current) {
      coveLightAftRef.current.intensity = config.lighting.interior.coveIntensity * coveScale;
    }
    if (aisleFillRef.current) {
      aisleFillRef.current.intensity = config.lighting.interior.aisleFillIntensity * cabinBlend;
    }
  });

  return (
    <>
      <hemisphereLight
        ref={hemiLightRef}
        args={[
          config.lighting.exterior.hemisphereSkyColor,
          config.lighting.exterior.hemisphereGroundColor,
          config.lighting.exterior.hemisphereIntensity,
        ]}
      />
      <directionalLight
        ref={sunLightRef}
        position={config.lighting.exterior.sunPosition}
        color={config.lighting.exterior.sunColor}
        intensity={config.lighting.exterior.sunIntensity}
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-camera-near={2}
        shadow-camera-far={75}
        shadow-camera-left={-18}
        shadow-camera-right={18}
        shadow-camera-top={18}
        shadow-camera-bottom={-18}
        shadow-bias={-0.0005}
        shadow-normalBias={0.02}
      />
      <directionalLight
        position={[-18, 10, -22]}
        color="#a9d4ff"
        intensity={config.lighting.exterior.rimIntensity}
      />

      <group ref={aircraftGroupRef} name="UnifiedAircraftAssembly">
        <AirplaneModel config={config.airplane} scrollProgressRef={dampedProgressRef} />
        <AirplaneCabin
          config={config.cabin}
          liveryAccentColor={config.airplane.liveryAccentColor}
        />

        <pointLight
          ref={coveLightForeRef}
          position={[0, 1.22, 3.6]}
          color={config.lighting.interior.ambientWarmthColor}
          intensity={config.lighting.interior.coveIntensity * 0.65}
          distance={9}
          decay={1.6}
        />
        <pointLight
          ref={coveLightMidRef}
          position={[0, 1.25, 0.0]}
          color={config.lighting.interior.ambientWarmthColor}
          intensity={config.lighting.interior.coveIntensity * 0.75}
          distance={10}
          decay={1.5}
        />
        <pointLight
          ref={coveLightAftRef}
          position={[0, 1.22, -4.2]}
          color={config.lighting.interior.ambientWarmthColor}
          intensity={config.lighting.interior.coveIntensity * 0.65}
          distance={10}
          decay={1.5}
        />
        <pointLight
          ref={aisleFillRef}
          position={[0, 0.35, -1.5]}
          color="#fff4e0"
          intensity={0.2}
          distance={11}
          decay={1.5}
        />
      </group>

      <CameraController
        keyframes={config.cameraPath}
        scrollProgressRef={scrollProgressRef}
        dampedProgressRef={dampedProgressRef}
      />
    </>
  );
}

export function AirplaneScene({ config, scrollProgressRef }) {
  const isSoftwareGl = useMemo(() => detectSoftwareWebGL(), []);
  const [contextLost, setContextLost] = useState(false);
  const dampedProgressRef = useRef(0);
  const palette = SKY_PRESETS[config.background];

  return (
    <div className="airplane-hero-canvas-layer" style={{ background: palette.midSky }}>
      {contextLost ? (
        <div
          className="flex h-full w-full items-center justify-center text-white"
          style={{
            background: `linear-gradient(180deg, ${palette.zenith} 0%, ${palette.midSky} 55%, ${palette.horizon} 100%)`,
          }}
        >
          <p className="text-sm font-medium opacity-90">
            3D viewport paused — restoring graphics context.
          </p>
        </div>
      ) : (
        <Canvas
          dpr={isSoftwareGl ? 1 : [1, 2]}
          shadows={!isSoftwareGl}
          camera={{
            fov: config.cameraPath[0]?.fov ?? 40,
            near: 0.08,
            far: 450,
            position: config.cameraStartPosition,
          }}
          gl={{
            antialias: !isSoftwareGl,
            powerPreference: 'high-performance',
            toneMapping: THREE.ACESFilmicToneMapping,
            toneMappingExposure: 1.06,
          }}
          onCreated={({ gl }) => {
            const canvas = gl.domElement;
            const handleLost = (e) => {
              e.preventDefault();
              setContextLost(true);
            };
            const handleRestored = () => {
              setContextLost(false);
            };
            canvas.addEventListener('webglcontextlost', handleLost);
            canvas.addEventListener('webglcontextrestored', handleRestored);
          }}
        >
          <StudioEnvironmentAndFog
            fogColorHex={palette.fogColor}
            scrollProgressRef={dampedProgressRef}
          />
          <SkyEnvironment
            preset={config.background}
            sunPosition={config.lighting.exterior.sunPosition}
          />
          <CloudEnvironment
            config={config.clouds}
            scrollProgressRef={dampedProgressRef}
          />
          <SynchronizedAircraftAndLights
            config={config}
            scrollProgressRef={scrollProgressRef}
            dampedProgressRef={dampedProgressRef}
          />
        </Canvas>
      )}
    </div>
  );
}
