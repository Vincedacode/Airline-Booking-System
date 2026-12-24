import { Suspense, useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { useGLTF } from '@react-three/drei';
import * as THREE from 'three';
import { HERO_WINDOW_COORD } from './hero.config.js';
import { createFuselagePanelTexture, createWingPanelTexture } from './proceduralTextures.js';

const FUSELAGE_RADIUS = 1.95;
const CABIN_START_Z = -7.2;
const CABIN_END_Z = 7.2;
const WINDOW_SILL_Y = 0.06;
const WINDOW_TOP_Y = 0.46;
const WINDOW_CENTER_Y = (WINDOW_SILL_Y + WINDOW_TOP_Y) * 0.5;
const WINDOW_HEIGHT = WINDOW_TOP_Y - WINDOW_SILL_Y;
const WINDOW_WIDTH = 0.54;

export const WINDOW_Z_POSITIONS = Array.from({ length: 12 }, (_, i) => -5.85 + i * 1.1);

function ExternalGltfAirplane({ url }) {
  const gltf = useGLTF(url);
  return <primitive object={gltf.scene} />;
}

/**
 * Builds a realistic commercial passenger jet fuselage with physical window openings,
 * sculpted nose/cockpit, swept airfoil wings with winglets, dual turbofan engines,
 * and tail empennage — all aligned to the exact cabin coordinate frame.
 */
export function AirplaneModel({ config, scrollProgressRef }) {
  const leftFanRef = useRef(null);
  const rightFanRef = useRef(null);
  const heroWindowGlassRef = useRef(null);

  const fuselageTexture = useMemo(
    () => createFuselagePanelTexture(config.fuselageColor, config.liveryAccentColor),
    [config.fuselageColor, config.liveryAccentColor]
  );
  const wingTexture = useMemo(() => createWingPanelTexture(), []);

  useEffect(() => {
    return () => {
      fuselageTexture.dispose();
      wingTexture.dispose();
    };
  }, [fuselageTexture, wingTexture]);

  // Geometries constructed once via useMemo and disposed cleanly on unmount
  const geometries = useMemo(() => {
    const cabinLength = CABIN_END_Z - CABIN_START_Z;

    // Angles for window belt on cylinder of radius 1.95
    const thetaBottom = Math.asin(WINDOW_SILL_Y / FUSELAGE_RADIUS);
    const thetaTop = Math.asin(WINDOW_TOP_Y / FUSELAGE_RADIUS);

    const upperStart = Math.PI / 2 + thetaTop;
    const upperLength = Math.PI - 2 * thetaTop;
    const upperCrownGeo = new THREE.CylinderGeometry(
      FUSELAGE_RADIUS,
      FUSELAGE_RADIUS,
      cabinLength,
      48,
      1,
      true,
      upperStart,
      upperLength
    );
    upperCrownGeo.rotateX(Math.PI / 2);

    const lowerStart = 1.5 * Math.PI - thetaBottom;
    const lowerLength = Math.PI + 2 * thetaBottom;
    const lowerBellyGeo = new THREE.CylinderGeometry(
      FUSELAGE_RADIUS,
      FUSELAGE_RADIUS,
      cabinLength,
      48,
      1,
      true,
      lowerStart,
      lowerLength
    );
    lowerBellyGeo.rotateX(Math.PI / 2);

    // Sculpted parabolic nose cone from z = 7.2 to z = 12.6
    const nosePoints = [];
    const noseSteps = 28;
    for (let i = 0; i <= noseSteps; i++) {
      const t = i / noseSteps;
      const z = t * 5.4;
      const r = FUSELAGE_RADIUS * Math.pow(1 - t, 0.44);
      nosePoints.push(new THREE.Vector2(Math.max(0.01, r), z));
    }
    const noseGeo = new THREE.LatheGeometry(nosePoints, 48);
    noseGeo.rotateX(Math.PI / 2);
    noseGeo.translate(0, 0, CABIN_END_Z);

    // Tapered aft tail cone from z = -14.8 to z = -7.2
    const tailPoints = [];
    const tailSteps = 28;
    for (let i = 0; i <= tailSteps; i++) {
      const t = 1 - i / tailSteps;
      const z = -t * 7.6;
      const r = FUSELAGE_RADIUS * (1 - Math.pow(t, 1.35) * 0.91);
      tailPoints.push(new THREE.Vector2(Math.max(0.08, r), z));
    }
    const tailGeo = new THREE.LatheGeometry(tailPoints, 48);
    tailGeo.rotateX(Math.PI / 2);
    tailGeo.translate(0, 0, CABIN_START_Z);

    // Swept airfoil wing extruded shape (left & right mirrored)
    const buildWingShape = (side) => {
      const shape = new THREE.Shape();
      shape.moveTo(0, 2.3);
      shape.lineTo(side * 12.8, -3.1);
      shape.lineTo(side * 13.3, -4.1);
      shape.lineTo(side * 0.8, -1.8);
      shape.closePath();
      return shape;
    };

    const wingExtrudeOpts = {
      depth: 0.24,
      bevelEnabled: true,
      bevelThickness: 0.08,
      bevelSize: 0.08,
      bevelSegments: 3,
      steps: 1,
    };

    const rightWingGeo = new THREE.ExtrudeGeometry(buildWingShape(1), wingExtrudeOpts);
    rightWingGeo.rotateX(Math.PI / 2);

    const leftWingGeo = new THREE.ExtrudeGeometry(buildWingShape(-1), wingExtrudeOpts);
    leftWingGeo.rotateX(Math.PI / 2);

    // Vertical stabilizer (tail fin)
    const finShape = new THREE.Shape();
    finShape.moveTo(0, 0);
    finShape.lineTo(3.4, 0);
    finShape.lineTo(5.2, 4.9);
    finShape.lineTo(3.6, 4.9);
    finShape.lineTo(0.2, 0.8);
    finShape.closePath();

    const finGeo = new THREE.ExtrudeGeometry(finShape, {
      depth: 0.16,
      bevelEnabled: true,
      bevelThickness: 0.05,
      bevelSize: 0.05,
      bevelSegments: 3,
    });
    finGeo.rotateY(Math.PI / 2);
    finGeo.translate(-0.08, 1.15, -10.3);

    // Horizontal tail stabilizers
    const buildHStabShape = (side) => {
      const s = new THREE.Shape();
      s.moveTo(0, 0.9);
      s.lineTo(side * 4.9, -1.2);
      s.lineTo(side * 5.0, -2.0);
      s.lineTo(0.2 * side, -0.9);
      s.closePath();
      return s;
    };
    const hStabOpts = {
      depth: 0.12,
      bevelEnabled: true,
      bevelThickness: 0.04,
      bevelSize: 0.04,
      bevelSegments: 2,
    };
    const rightHStabGeo = new THREE.ExtrudeGeometry(buildHStabShape(1), hStabOpts);
    rightHStabGeo.rotateX(Math.PI / 2);
    const leftHStabGeo = new THREE.ExtrudeGeometry(buildHStabShape(-1), hStabOpts);
    leftHStabGeo.rotateX(Math.PI / 2);

    // Turbofan engine outer nacelle via LatheGeometry
    const nacellePts = [
      new THREE.Vector2(0.58, 1.55),
      new THREE.Vector2(0.68, 1.62),
      new THREE.Vector2(0.84, 1.25),
      new THREE.Vector2(0.88, 0.25),
      new THREE.Vector2(0.82, -0.75),
      new THREE.Vector2(0.65, -1.45),
      new THREE.Vector2(0.52, -1.45),
      new THREE.Vector2(0.58, 1.55),
    ];
    const nacelleGeo = new THREE.LatheGeometry(nacellePts, 36);
    nacelleGeo.rotateX(Math.PI / 2);

    // Window pane curved strip geometry
    const windowArcSpan = thetaTop - thetaBottom;
    const windowGlassGeo = new THREE.CylinderGeometry(
      FUSELAGE_RADIUS - 0.015,
      FUSELAGE_RADIUS - 0.015,
      WINDOW_WIDTH,
      12,
      1,
      true,
      0,
      windowArcSpan
    );

    return {
      upperCrownGeo,
      lowerBellyGeo,
      noseGeo,
      tailGeo,
      rightWingGeo,
      leftWingGeo,
      finGeo,
      rightHStabGeo,
      leftHStabGeo,
      nacelleGeo,
      windowGlassGeo,
      thetaBottom,
      thetaTop,
    };
  }, []);

  useEffect(() => {
    return () => {
      Object.values(geometries).forEach((val) => {
        if (val instanceof THREE.BufferGeometry) {
          val.dispose();
        }
      });
    };
  }, [geometries]);

  // Compute fuselage pillars between consecutive windows
  const pillarSegments = useMemo(() => {
    const segs = [];
    const halfW = WINDOW_WIDTH * 0.5;
    segs.push({
      zCenter: (CABIN_START_Z + (WINDOW_Z_POSITIONS[0] - halfW)) * 0.5,
      length: WINDOW_Z_POSITIONS[0] - halfW - CABIN_START_Z,
    });
    for (let i = 0; i < WINDOW_Z_POSITIONS.length - 1; i++) {
      const zA = WINDOW_Z_POSITIONS[i] + halfW;
      const zB = WINDOW_Z_POSITIONS[i + 1] - halfW;
      segs.push({ zCenter: (zA + zB) * 0.5, length: zB - zA });
    }
    const lastEnd = WINDOW_Z_POSITIONS[WINDOW_Z_POSITIONS.length - 1] + halfW;
    segs.push({
      zCenter: (lastEnd + CABIN_END_Z) * 0.5,
      length: CABIN_END_Z - lastEnd,
    });
    return segs;
  }, []);

  // Deterministic scroll-driven engine fan spin & hero window glass fade
  useFrame(() => {
    const p = scrollProgressRef.current;
    const fanAngle = p * Math.PI * 2 * config.turbineScrollTurns;
    if (leftFanRef.current) leftFanRef.current.rotation.z = fanAngle;
    if (rightFanRef.current) rightFanRef.current.rotation.z = -fanAngle;

    // Smoothly dissolve ONLY the single hero entry window glass pane right before lens entry
    if (heroWindowGlassRef.current) {
      const fadeStart = 0.46;
      const fadeEnd = 0.56;
      const t = THREE.MathUtils.clamp((p - fadeStart) / (fadeEnd - fadeStart), 0, 1);
      const opacity = THREE.MathUtils.lerp(0.34, 0.0, t);
      heroWindowGlassRef.current.opacity = opacity;
      heroWindowGlassRef.current.visible = opacity > 0.01;
    }
  });

  if (config.modelUrl) {
    return (
      <Suspense fallback={null}>
        <ExternalGltfAirplane url={config.modelUrl} />
      </Suspense>
    );
  }

  const renderTurbofan = (x, y, z, fanRef) => (
    <group position={[x, y, z]}>
      {/* Aerodynamic pylon connecting engine to wing */}
      <mesh position={[0, 0.68, -0.35]} castShadow>
        <boxGeometry args={[0.22, 0.85, 2.2]} />
        <meshStandardMaterial color="#e2e8f0" roughness={0.35} metalness={0.45} />
      </mesh>
      {/* Main engine outer nacelle */}
      <mesh geometry={geometries.nacelleGeo} castShadow receiveShadow>
        <meshPhysicalMaterial
          color={config.fuselageColor}
          roughness={0.22}
          metalness={0.18}
          clearcoat={0.85}
          clearcoatRoughness={0.12}
        />
      </mesh>
      {/* Polished brushed titanium intake lip */}
      <mesh position={[0, 0, 1.54]} castShadow>
        <torusGeometry args={[0.64, 0.085, 16, 42]} />
        <meshStandardMaterial color="#d8e1ec" roughness={0.14} metalness={0.92} />
      </mesh>
      {/* Dark acoustic intake barrel */}
      <mesh position={[0, 0, 0.95]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.59, 0.56, 1.15, 32, 1, true]} />
        <meshStandardMaterial color="#182232" roughness={0.75} metalness={0.25} side={THREE.BackSide} />
      </mesh>
      {/* Core exhaust nozzle */}
      <mesh position={[0, 0, -1.65]} rotation={[Math.PI / 2, 0, 0]}>
        <coneGeometry args={[0.42, 0.9, 28]} />
        <meshStandardMaterial color="#334155" roughness={0.35} metalness={0.82} />
      </mesh>
      {/* Rotating fan blades & spinner */}
      <group ref={fanRef} position={[0, 0, 1.1]}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <coneGeometry args={[0.17, 0.42, 24]} />
          <meshStandardMaterial color="#0f172a" roughness={0.28} metalness={0.65} />
        </mesh>
        {Array.from({ length: 16 }, (_, idx) => {
          const angle = (idx / 16) * Math.PI * 2;
          return (
            <group key={idx} rotation={[0, 0, angle]}>
              <mesh position={[0, 0.34, 0]} rotation={[0.42, 0, 0]}>
                <boxGeometry args={[0.075, 0.42, 0.018]} />
                <meshStandardMaterial color="#64748b" roughness={0.25} metalness={0.88} />
              </mesh>
            </group>
          );
        })}
      </group>
    </group>
  );

  return (
    <group name="CommercialJetExterior">
      {/* Upper Fuselage Crown */}
      <mesh geometry={geometries.upperCrownGeo} castShadow receiveShadow>
        <meshPhysicalMaterial
          map={fuselageTexture}
          roughness={0.2}
          metalness={0.14}
          clearcoat={0.9}
          clearcoatRoughness={0.1}
        />
      </mesh>

      {/* Lower Fuselage Belly */}
      <mesh geometry={geometries.lowerBellyGeo} castShadow receiveShadow>
        <meshPhysicalMaterial
          map={fuselageTexture}
          roughness={0.24}
          metalness={0.18}
          clearcoat={0.8}
          clearcoatRoughness={0.14}
        />
      </mesh>

      {/* Window Belt Pillars (Left -X and Right +X) */}
      {pillarSegments.map((seg, idx) => (
        <group key={`pillars-${idx}`}>
          <mesh position={[FUSELAGE_RADIUS - 0.03, WINDOW_CENTER_Y, seg.zCenter]} castShadow receiveShadow>
            <boxGeometry args={[0.14, WINDOW_HEIGHT + 0.02, seg.length]} />
            <meshPhysicalMaterial
              color={config.fuselageColor}
              roughness={0.2}
              metalness={0.15}
              clearcoat={0.85}
            />
          </mesh>
          <mesh position={[-(FUSELAGE_RADIUS - 0.03), WINDOW_CENTER_Y, seg.zCenter]} castShadow receiveShadow>
            <boxGeometry args={[0.14, WINDOW_HEIGHT + 0.02, seg.length]} />
            <meshPhysicalMaterial
              color={config.fuselageColor}
              roughness={0.2}
              metalness={0.15}
              clearcoat={0.85}
            />
          </mesh>
        </group>
      ))}

      {/* Passenger Window Frames & Glazing */}
      {WINDOW_Z_POSITIONS.map((wz, idx) => {
        const isHeroWindow = Math.abs(wz - HERO_WINDOW_COORD.z) < 0.05;
        return (
          <group key={`win-${idx}`}>
            <mesh
              position={[FUSELAGE_RADIUS - 0.02, WINDOW_CENTER_Y, wz]}
              rotation={[0, Math.PI / 2, 0]}
            >
              <ringGeometry args={[0.21, 0.25, 24]} />
              <meshStandardMaterial color="#1e293b" roughness={0.4} metalness={0.3} side={THREE.DoubleSide} />
            </mesh>
            <mesh
              position={[FUSELAGE_RADIUS - 0.015, WINDOW_CENTER_Y, wz]}
              rotation={[0, Math.PI / 2, 0]}
              renderOrder={4}
            >
              <planeGeometry args={[WINDOW_WIDTH - 0.04, WINDOW_HEIGHT - 0.04]} />
              {isHeroWindow ? (
                <meshPhysicalMaterial
                  ref={heroWindowGlassRef}
                  color="#d8ecff"
                  roughness={0.06}
                  metalness={0.05}
                  transparent
                  opacity={0.34}
                  depthWrite={false}
                  clearcoat={1}
                />
              ) : (
                <meshPhysicalMaterial
                  color="#d8ecff"
                  roughness={0.06}
                  metalness={0.05}
                  transparent
                  opacity={0.32}
                  depthWrite={false}
                  clearcoat={1}
                />
              )}
            </mesh>

            <mesh
              position={[-(FUSELAGE_RADIUS - 0.02), WINDOW_CENTER_Y, wz]}
              rotation={[0, -Math.PI / 2, 0]}
            >
              <ringGeometry args={[0.21, 0.25, 24]} />
              <meshStandardMaterial color="#1e293b" roughness={0.4} metalness={0.3} side={THREE.DoubleSide} />
            </mesh>
            <mesh
              position={[-(FUSELAGE_RADIUS - 0.015), WINDOW_CENTER_Y, wz]}
              rotation={[0, -Math.PI / 2, 0]}
              renderOrder={4}
            >
              <planeGeometry args={[WINDOW_WIDTH - 0.04, WINDOW_HEIGHT - 0.04]} />
              <meshPhysicalMaterial
                color="#d8ecff"
                roughness={0.06}
                metalness={0.05}
                transparent
                opacity={0.32}
                depthWrite={false}
                clearcoat={1}
              />
            </mesh>
          </group>
        );
      })}

      {/* Sculpted Nose Section */}
      <mesh geometry={geometries.noseGeo} castShadow receiveShadow>
        <meshPhysicalMaterial
          color={config.fuselageColor}
          roughness={0.18}
          metalness={0.14}
          clearcoat={0.92}
          clearcoatRoughness={0.08}
        />
      </mesh>

      {/* Cockpit Windshield Visor */}
      <group position={[0, 0.56, 9.7]} rotation={[0.38, 0, 0]}>
        <mesh position={[0, 0, 0]}>
          <cylinderGeometry args={[1.24, 1.32, 0.52, 24, 1, true, -0.78, 1.56]} />
          <meshPhysicalMaterial
            color="#0b1726"
            roughness={0.06}
            metalness={0.25}
            clearcoat={1}
            clearcoatRoughness={0.04}
          />
        </mesh>
      </group>

      {/* Nose Radome Tip */}
      <mesh position={[0, -0.04, 12.45]} rotation={[Math.PI / 2, 0, 0]}>
        <sphereGeometry args={[0.32, 24, 16]} />
        <meshPhysicalMaterial color={config.fuselageColor} roughness={0.22} clearcoat={0.85} />
      </mesh>

      {/* Aft Tapered Tail Cone */}
      <mesh geometry={geometries.tailGeo} castShadow receiveShadow>
        <meshPhysicalMaterial
          color={config.fuselageColor}
          roughness={0.2}
          metalness={0.16}
          clearcoat={0.88}
        />
      </mesh>

      {/* Vertical Stabilizer Fin */}
      <mesh geometry={geometries.finGeo} castShadow receiveShadow>
        <meshPhysicalMaterial
          color={config.liveryAccentColor}
          roughness={0.22}
          metalness={0.18}
          clearcoat={0.9}
        />
      </mesh>

      {/* Horizontal Tail Stabilizers */}
      <group position={[0, 0.35, -12.3]}>
        <mesh geometry={geometries.rightHStabGeo} rotation={[0, 0, 0.08]} castShadow receiveShadow>
          <meshPhysicalMaterial color="#e8eef6" roughness={0.24} metalness={0.2} clearcoat={0.7} />
        </mesh>
        <mesh geometry={geometries.leftHStabGeo} rotation={[0, 0, -0.08]} castShadow receiveShadow>
          <meshPhysicalMaterial color="#e8eef6" roughness={0.24} metalness={0.2} clearcoat={0.7} />
        </mesh>
      </group>

      {/* Wingbox Belly Fairing */}
      <mesh position={[0, -1.45, 0.3]} scale={[1.15, 0.65, 3.6]} castShadow>
        <sphereGeometry args={[1.45, 28, 16]} />
        <meshStandardMaterial color="#dce4ef" roughness={0.32} metalness={0.25} />
      </mesh>

      {/* Starboard (+X) Wing */}
      <group position={[1.45, -0.82, 0.8]} rotation={[0, 0, 0.085]}>
        <mesh geometry={geometries.rightWingGeo} castShadow receiveShadow>
          <meshPhysicalMaterial
            map={wingTexture}
            roughness={0.26}
            metalness={0.24}
            clearcoat={0.75}
          />
        </mesh>
        <mesh position={[13.05, 0.62, -3.65]} rotation={[0.18, 0, -0.35]} castShadow>
          <boxGeometry args={[0.14, 1.35, 0.92]} />
          <meshPhysicalMaterial color={config.liveryAccentColor} roughness={0.22} clearcoat={0.85} />
        </mesh>
        {[3.2, 6.2, 9.1].map((wx, i) => (
          <mesh key={`rf-${i}`} position={[wx, -0.22, -1.1 - i * 0.85]} rotation={[Math.PI / 2, 0, 0]}>
            <capsuleGeometry args={[0.11, 0.95, 6, 12]} />
            <meshStandardMaterial color="#cbd5e1" roughness={0.35} metalness={0.35} />
          </mesh>
        ))}
        {renderTurbofan(4.65, -0.78, 0.65, rightFanRef)}
      </group>

      {/* Port (-X) Wing */}
      <group position={[-1.45, -0.82, 0.8]} rotation={[0, 0, -0.085]}>
        <mesh geometry={geometries.leftWingGeo} castShadow receiveShadow>
          <meshPhysicalMaterial
            map={wingTexture}
            roughness={0.26}
            metalness={0.24}
            clearcoat={0.75}
          />
        </mesh>
        <mesh position={[-13.05, 0.62, -3.65]} rotation={[0.18, 0, 0.35]} castShadow>
          <boxGeometry args={[0.14, 1.35, 0.92]} />
          <meshPhysicalMaterial color={config.liveryAccentColor} roughness={0.22} clearcoat={0.85} />
        </mesh>
        {[3.2, 6.2, 9.1].map((wx, i) => (
          <mesh key={`lf-${i}`} position={[-wx, -0.22, -1.1 - i * 0.85]} rotation={[Math.PI / 2, 0, 0]}>
            <capsuleGeometry args={[0.11, 0.95, 6, 12]} />
            <meshStandardMaterial color="#cbd5e1" roughness={0.35} metalness={0.35} />
          </mesh>
        ))}
        {renderTurbofan(-4.65, -0.78, 0.65, leftFanRef)}
      </group>
    </group>
  );
}
