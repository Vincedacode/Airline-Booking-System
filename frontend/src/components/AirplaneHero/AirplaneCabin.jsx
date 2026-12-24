import { Suspense, useEffect, useMemo, useRef } from 'react';
import { useGLTF } from '@react-three/drei';
import * as THREE from 'three';
import { WINDOW_Z_POSITIONS } from './AirplaneModel.jsx';
import { CabinOccupants } from './CabinOccupants.jsx';
import {
  createCabinPanelTexture,
  createCarpetTexture,
  createSeatLeatherTexture,
  createSeatScreenTexture,
} from './proceduralTextures.js';

const CABIN_RADIUS = 1.79;
const CABIN_LENGTH = 14.4;
const FLOOR_Y = -0.68;

function ExternalGltfCabin({ url }) {
  const gltf = useGLTF(url);
  return <primitive object={gltf.scene} />;
}

/**
 * Builds sculpted, multi-part modern ergonomic commercial airline seat geometries
 * shared across InstancedMesh instances.
 */
function buildModernSeatGeometries() {
  // 1. Contoured seat pan cushion
  const panShape = new THREE.Shape();
  panShape.moveTo(-0.14, -0.37);
  panShape.lineTo(0.18, -0.37);
  panShape.quadraticCurveTo(0.255, -0.37, 0.255, -0.325);
  panShape.quadraticCurveTo(0.25, -0.275, 0.17, -0.27);
  panShape.lineTo(-0.11, -0.285);
  panShape.quadraticCurveTo(-0.155, -0.295, -0.14, -0.37);

  const seatPanGeo = new THREE.ExtrudeGeometry(panShape, {
    depth: 0.265,
    bevelEnabled: true,
    bevelThickness: 0.022,
    bevelSize: 0.018,
    bevelSegments: 4,
    curveSegments: 12,
  });
  seatPanGeo.translate(0, 0, -0.1325);
  seatPanGeo.rotateY(-Math.PI / 2);

  // 2. Ergonomic S-curve lumbar backrest cushion
  const backShape = new THREE.Shape();
  backShape.moveTo(-0.165, -0.27);
  backShape.quadraticCurveTo(-0.195, -0.02, -0.225, 0.26);
  backShape.quadraticCurveTo(-0.228, 0.295, -0.188, 0.295);
  backShape.quadraticCurveTo(-0.148, 0.285, -0.135, 0.18);
  backShape.quadraticCurveTo(-0.095, -0.02, -0.095, -0.14);
  backShape.quadraticCurveTo(-0.095, -0.25, -0.13, -0.275);
  backShape.closePath();

  const backrestGeo = new THREE.ExtrudeGeometry(backShape, {
    depth: 0.255,
    bevelEnabled: true,
    bevelThickness: 0.024,
    bevelSize: 0.016,
    bevelSegments: 4,
    curveSegments: 14,
  });
  backrestGeo.translate(0, 0, -0.1275);
  backrestGeo.rotateY(-Math.PI / 2);

  // 3. Composite molded rear seatback shell
  const shellShape = new THREE.Shape();
  shellShape.moveTo(-0.182, -0.285);
  shellShape.quadraticCurveTo(-0.215, -0.02, -0.244, 0.275);
  shellShape.quadraticCurveTo(-0.244, 0.315, -0.205, 0.315);
  shellShape.lineTo(-0.185, 0.305);
  shellShape.quadraticCurveTo(-0.185, -0.02, -0.155, -0.275);
  shellShape.closePath();

  const rearShellGeo = new THREE.ExtrudeGeometry(shellShape, {
    depth: 0.285,
    bevelEnabled: true,
    bevelThickness: 0.016,
    bevelSize: 0.012,
    bevelSegments: 3,
    curveSegments: 14,
  });
  rearShellGeo.translate(0, 0, -0.1425);
  rearShellGeo.rotateY(-Math.PI / 2);

  // 4. Curved winged 6-way headrest
  const hrShape = new THREE.Shape();
  hrShape.moveTo(-0.128, 0.045);
  hrShape.quadraticCurveTo(-0.095, 0.005, 0, 0.0);
  hrShape.quadraticCurveTo(0.095, 0.005, 0.128, 0.045);
  hrShape.quadraticCurveTo(0.135, 0.02, 0.115, -0.025);
  hrShape.quadraticCurveTo(0.055, -0.048, 0, -0.048);
  hrShape.quadraticCurveTo(-0.055, -0.048, -0.115, -0.025);
  hrShape.quadraticCurveTo(-0.135, 0.02, -0.128, 0.045);

  const headrestGeo = new THREE.ExtrudeGeometry(hrShape, {
    depth: 0.145,
    bevelEnabled: true,
    bevelThickness: 0.018,
    bevelSize: 0.012,
    bevelSegments: 3,
    curveSegments: 12,
  });
  headrestGeo.translate(0, 0, -0.0725);
  headrestGeo.rotateX(Math.PI / 2);

  // 5. Sleek cantilevered modern armrest
  const armShape = new THREE.Shape();
  armShape.moveTo(-0.15, -0.21);
  armShape.lineTo(-0.09, -0.16);
  armShape.lineTo(0.16, -0.155);
  armShape.quadraticCurveTo(0.2, -0.158, 0.195, -0.188);
  armShape.quadraticCurveTo(0.185, -0.208, 0.12, -0.21);
  armShape.lineTo(-0.11, -0.22);
  armShape.quadraticCurveTo(-0.16, -0.23, -0.15, -0.21);

  const armrestGeo = new THREE.ExtrudeGeometry(armShape, {
    depth: 0.028,
    bevelEnabled: true,
    bevelThickness: 0.009,
    bevelSize: 0.008,
    bevelSegments: 3,
    curveSegments: 10,
  });
  armrestGeo.translate(0, 0, -0.014);
  armrestGeo.rotateY(-Math.PI / 2);

  // 6. Sculpted brushed aluminum seat leg frame
  const legShape = new THREE.Shape();
  legShape.moveTo(-0.12, -0.68);
  legShape.lineTo(0.13, -0.68);
  legShape.lineTo(0.1, -0.64);
  legShape.lineTo(0.08, -0.37);
  legShape.lineTo(0.03, -0.37);
  legShape.lineTo(0.01, -0.62);
  legShape.lineTo(-0.06, -0.62);
  legShape.lineTo(-0.08, -0.37);
  legShape.lineTo(-0.13, -0.37);
  legShape.lineTo(-0.14, -0.64);
  legShape.closePath();

  const legGeo = new THREE.ExtrudeGeometry(legShape, {
    depth: 0.026,
    bevelEnabled: true,
    bevelThickness: 0.005,
    bevelSize: 0.004,
    bevelSegments: 2,
  });
  legGeo.translate(0, 0, -0.013);
  legGeo.rotateY(-Math.PI / 2);

  // 7. Recessed 4K seatback IFE screen
  const screenGeo = new THREE.PlaneGeometry(0.21, 0.135);

  const normalizeSeatUVs = (geo, vAxis) => {
    geo.computeBoundingBox();
    const bb = geo.boundingBox;
    if (!bb) return;
    const pos = geo.attributes.position;
    const uv = geo.attributes.uv;
    const spanX = Math.max(0.001, bb.max.x - bb.min.x);
    const vMin = vAxis === 'y' ? bb.min.y : bb.min.z;
    const vSpan = Math.max(0.001, (vAxis === 'y' ? bb.max.y : bb.max.z) - vMin);
    for (let i = 0; i < pos.count; i++) {
      const uVal = (pos.getX(i) - bb.min.x) / spanX;
      const vCoord = vAxis === 'y' ? pos.getY(i) : pos.getZ(i);
      const vVal = (vCoord - vMin) / vSpan;
      uv.setXY(i, uVal, vVal);
    }
    uv.needsUpdate = true;
  };

  normalizeSeatUVs(seatPanGeo, 'z');
  normalizeSeatUVs(backrestGeo, 'y');

  return {
    seatPanGeo,
    backrestGeo,
    rearShellGeo,
    headrestGeo,
    armrestGeo,
    legGeo,
    screenGeo,
  };
}

export function AirplaneCabin({ config, liveryAccentColor }) {
  const carpetTexture = useMemo(() => createCarpetTexture(config.carpetColor), [config.carpetColor]);
  const seatTexture = useMemo(
    () => createSeatLeatherTexture(config.seatColor, config.seatAccentColor),
    [config.seatAccentColor, config.seatColor]
  );
  const screenTexture = useMemo(() => createSeatScreenTexture(), []);
  const panelTexture = useMemo(
    () => createCabinPanelTexture(config.interiorShellColor),
    [config.interiorShellColor]
  );

  const seatGeos = useMemo(() => buildModernSeatGeometries(), []);

  useEffect(() => {
    return () => {
      carpetTexture.dispose();
      seatTexture.dispose();
      screenTexture.dispose();
      panelTexture.dispose();
      Object.values(seatGeos).forEach((g) => g.dispose());
    };
  }, [carpetTexture, panelTexture, screenTexture, seatGeos, seatTexture]);

  const shellGeometries = useMemo(() => {
    const thetaBottom = Math.asin(0.06 / CABIN_RADIUS);
    const thetaTop = Math.asin(0.46 / CABIN_RADIUS);

    const lowerDadoRight = new THREE.CylinderGeometry(
      CABIN_RADIUS,
      CABIN_RADIUS,
      CABIN_LENGTH,
      24,
      1,
      true,
      Math.PI / 2 - 0.52,
      0.52 + thetaBottom
    );
    lowerDadoRight.rotateX(Math.PI / 2);

    const lowerDadoLeft = new THREE.CylinderGeometry(
      CABIN_RADIUS,
      CABIN_RADIUS,
      CABIN_LENGTH,
      24,
      1,
      true,
      1.5 * Math.PI - thetaBottom,
      0.52 + thetaBottom
    );
    lowerDadoLeft.rotateX(Math.PI / 2);

    const ceilingArch = new THREE.CylinderGeometry(
      CABIN_RADIUS - 0.04,
      CABIN_RADIUS - 0.04,
      CABIN_LENGTH,
      36,
      1,
      true,
      Math.PI / 2 + thetaTop,
      Math.PI - 2 * thetaTop
    );
    ceilingArch.rotateX(Math.PI / 2);

    return { lowerDadoRight, lowerDadoLeft, ceilingArch };
  }, []);

  useEffect(() => {
    return () => {
      shellGeometries.lowerDadoRight.dispose();
      shellGeometries.lowerDadoLeft.dispose();
      shellGeometries.ceilingArch.dispose();
    };
  }, [shellGeometries]);

  const rowZPositions = useMemo(() => {
    const count = Math.max(6, Math.min(12, config.rowCount));
    return Array.from({ length: count }, (_, i) => -5.3 + i * 1.1);
  }, [config.rowCount]);

  const seatXOffsets = useMemo(() => [-1.42, -1.04, -0.66, 0.66, 1.04, 1.42], []);

  const seatInstances = useMemo(() => {
    const items = [];
    for (const rz of rowZPositions) {
      for (const sx of seatXOffsets) {
        items.push({ x: sx, z: rz });
      }
    }
    return items;
  }, [rowZPositions, seatXOffsets]);

  const panInstRef = useRef(null);
  const backInstRef = useRef(null);
  const shellInstRef = useRef(null);
  const headrestInstRef = useRef(null);
  const screenInstRef = useRef(null);
  const armrestInstRef = useRef(null);
  const legInstRef = useRef(null);

  useEffect(() => {
    const totalSeats = seatInstances.length;
    const dummy = new THREE.Object3D();

    for (let i = 0; i < totalSeats; i++) {
      const { x, z } = seatInstances[i];

      dummy.position.set(x, 0, z);
      dummy.rotation.set(0, 0, 0);
      dummy.scale.set(1, 1, 1);
      dummy.updateMatrix();
      panInstRef.current?.setMatrixAt(i, dummy.matrix);
      backInstRef.current?.setMatrixAt(i, dummy.matrix);
      shellInstRef.current?.setMatrixAt(i, dummy.matrix);

      dummy.position.set(x, 0.365, z - 0.185);
      dummy.rotation.set(-0.11, 0, 0);
      dummy.updateMatrix();
      headrestInstRef.current?.setMatrixAt(i, dummy.matrix);

      dummy.position.set(x, 0.12, z - 0.248);
      dummy.rotation.set(-0.11, Math.PI, 0);
      dummy.updateMatrix();
      screenInstRef.current?.setMatrixAt(i, dummy.matrix);

      for (let sideIdx = 0; sideIdx < 2; sideIdx++) {
        const offsetX = sideIdx === 0 ? -0.172 : 0.172;
        dummy.position.set(x + offsetX, 0, z);
        dummy.rotation.set(0, 0, 0);
        dummy.updateMatrix();
        armrestInstRef.current?.setMatrixAt(i * 2 + sideIdx, dummy.matrix);

        const legOffsetX = sideIdx === 0 ? -0.115 : 0.115;
        dummy.position.set(x + legOffsetX, 0, z);
        dummy.updateMatrix();
        legInstRef.current?.setMatrixAt(i * 2 + sideIdx, dummy.matrix);
      }
    }

    [
      panInstRef.current,
      backInstRef.current,
      shellInstRef.current,
      headrestInstRef.current,
      screenInstRef.current,
      armrestInstRef.current,
      legInstRef.current,
    ].forEach((inst) => {
      if (inst) {
        inst.instanceMatrix.needsUpdate = true;
        inst.computeBoundingSphere();
      }
    });
  }, [seatInstances]);

  const wallPillars = useMemo(() => {
    const halfW = 0.27;
    const pillars = [];
    pillars.push({
      zCenter: (-7.2 + (WINDOW_Z_POSITIONS[0] - halfW)) * 0.5,
      length: WINDOW_Z_POSITIONS[0] - halfW + 7.2,
    });
    for (let i = 0; i < WINDOW_Z_POSITIONS.length - 1; i++) {
      const a = WINDOW_Z_POSITIONS[i] + halfW;
      const b = WINDOW_Z_POSITIONS[i + 1] - halfW;
      pillars.push({ zCenter: (a + b) * 0.5, length: b - a });
    }
    const last = WINDOW_Z_POSITIONS[WINDOW_Z_POSITIONS.length - 1] + halfW;
    pillars.push({ zCenter: (last + 7.2) * 0.5, length: 7.2 - last });
    return pillars;
  }, []);

  if (config.modelUrl) {
    return (
      <Suspense fallback={null}>
        <ExternalGltfCabin url={config.modelUrl} />
      </Suspense>
    );
  }

  const totalSeats = seatInstances.length;

  return (
    <group name="CommercialJetInteriorCabin">
      <mesh position={[0, FLOOR_Y, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[3.44, CABIN_LENGTH]} />
        <meshStandardMaterial color="#18202c" roughness={0.88} metalness={0.05} />
      </mesh>

      <mesh position={[0, FLOOR_Y + 0.01, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[0.84, CABIN_LENGTH - 0.2]} />
        <meshStandardMaterial map={carpetTexture} roughness={0.94} metalness={0.02} />
      </mesh>

      {[-1.54, -0.54, 0.54, 1.54].map((tx, idx) => (
        <mesh key={`seat-track-${idx}`} position={[tx, FLOOR_Y + 0.008, 0]}>
          <boxGeometry args={[0.045, 0.012, CABIN_LENGTH - 0.6]} />
          <meshStandardMaterial color="#94a3b8" roughness={0.28} metalness={0.82} />
        </mesh>
      ))}

      {[-0.41, 0.41].map((ax, idx) => (
        <mesh key={`aisle-led-${idx}`} position={[ax, FLOOR_Y + 0.015, 0]}>
          <boxGeometry args={[0.016, 0.008, CABIN_LENGTH - 0.4]} />
          <meshStandardMaterial
            color={config.coveLightColor}
            emissive={config.coveLightColor}
            emissiveIntensity={0.65}
            roughness={0.3}
          />
        </mesh>
      ))}

      <mesh geometry={shellGeometries.lowerDadoRight} receiveShadow>
        <meshStandardMaterial
          map={panelTexture}
          roughness={0.55}
          metalness={0.06}
          side={THREE.BackSide}
        />
      </mesh>
      <mesh geometry={shellGeometries.lowerDadoLeft} receiveShadow>
        <meshStandardMaterial
          map={panelTexture}
          roughness={0.55}
          metalness={0.06}
          side={THREE.BackSide}
        />
      </mesh>
      <mesh geometry={shellGeometries.ceilingArch} receiveShadow>
        <meshStandardMaterial
          map={panelTexture}
          roughness={0.48}
          metalness={0.05}
          side={THREE.BackSide}
        />
      </mesh>

      {wallPillars.map((p, idx) => (
        <group key={`in-pillar-${idx}`}>
          <mesh position={[CABIN_RADIUS - 0.04, 0.26, p.zCenter]} receiveShadow>
            <boxGeometry args={[0.14, 0.44, p.length]} />
            <meshStandardMaterial color={config.interiorShellColor} roughness={0.52} />
          </mesh>
          <mesh position={[-(CABIN_RADIUS - 0.04), 0.26, p.zCenter]} receiveShadow>
            <boxGeometry args={[0.14, 0.44, p.length]} />
            <meshStandardMaterial color={config.interiorShellColor} roughness={0.52} />
          </mesh>
        </group>
      ))}

      {WINDOW_Z_POSITIONS.map((wz, idx) => (
        <group key={`in-win-trim-${idx}`}>
          <mesh position={[CABIN_RADIUS - 0.06, 0.05, wz]}>
            <boxGeometry args={[0.12, 0.03, 0.56]} />
            <meshStandardMaterial color="#d8d4cb" roughness={0.42} />
          </mesh>
          <mesh position={[-(CABIN_RADIUS - 0.06), 0.05, wz]}>
            <boxGeometry args={[0.12, 0.03, 0.56]} />
            <meshStandardMaterial color="#d8d4cb" roughness={0.42} />
          </mesh>
        </group>
      ))}

      {[-1, 1].map((side) => (
        <group key={`bins-${side}`}>
          <mesh position={[side * 1.15, 1.05, 0]} rotation={[0, 0, side * 0.26]} castShadow receiveShadow>
            <boxGeometry args={[0.78, 0.56, CABIN_LENGTH - 0.3]} />
            <meshStandardMaterial map={panelTexture} roughness={0.42} metalness={0.08} />
          </mesh>
          <mesh position={[side * 0.78, 0.76, 0]}>
            <boxGeometry args={[0.1, 0.08, CABIN_LENGTH - 0.35]} />
            <meshStandardMaterial color="#d7d2c9" roughness={0.35} metalness={0.2} />
          </mesh>
          <mesh position={[side * 0.68, 1.38, 0]}>
            <boxGeometry args={[0.14, 0.05, CABIN_LENGTH - 0.4]} />
            <meshStandardMaterial
              color={config.coveLightColor}
              emissive={config.coveLightColor}
              emissiveIntensity={2.2}
              toneMapped={false}
            />
          </mesh>
          {rowZPositions.map((rz, rIdx) => (
            <group key={`psu-${side}-${rIdx}`} position={[side * 1.02, 0.76, rz + 0.15]}>
              <mesh position={[side * -0.18, 0.18, 0]}>
                <boxGeometry args={[0.03, 0.04, 0.16]} />
                <meshStandardMaterial color="#94a3b8" roughness={0.25} metalness={0.8} />
              </mesh>
              {[-0.22, 0, 0.22].map((ox, lIdx) => (
                <group key={`light-${lIdx}`} position={[side * ox, -0.02, 0]}>
                  <mesh rotation={[Math.PI / 2, 0, 0]}>
                    <cylinderGeometry args={[0.022, 0.022, 0.02, 12]} />
                    <meshStandardMaterial
                      color="#ffe8bf"
                      emissive="#ffd089"
                      emissiveIntensity={1.6}
                    />
                  </mesh>
                  <mesh position={[0, 0, -0.1]} rotation={[Math.PI / 2, 0, 0]}>
                    <cylinderGeometry args={[0.018, 0.018, 0.02, 12]} />
                    <meshStandardMaterial color="#94a3b8" roughness={0.4} metalness={0.5} />
                  </mesh>
                </group>
              ))}
            </group>
          ))}
        </group>
      ))}

      <mesh position={[0, 1.56, 0]} receiveShadow>
        <boxGeometry args={[1.22, 0.12, CABIN_LENGTH - 0.2]} />
        <meshStandardMaterial color="#f2efe9" roughness={0.48} metalness={0.04} />
      </mesh>
      <mesh position={[0, 1.49, 0]}>
        <boxGeometry args={[0.16, 0.02, CABIN_LENGTH - 0.5]} />
        <meshStandardMaterial
          color="#fff1d6"
          emissive={config.coveLightColor}
          emissiveIntensity={1.15}
        />
      </mesh>

      <group position={[0, 0.25, -7.08]}>
        <mesh rotation={[Math.PI / 2, 0, 0]} receiveShadow>
          <cylinderGeometry args={[CABIN_RADIUS - 0.02, CABIN_RADIUS - 0.02, 0.14, 36]} />
          <meshStandardMaterial color="#ded9cf" roughness={0.55} />
        </mesh>
        <mesh position={[0, -0.05, 0.09]}>
          <boxGeometry args={[0.76, 1.82, 0.04]} />
          <meshStandardMaterial color="#1f2937" roughness={0.45} metalness={0.25} />
        </mesh>
        <mesh position={[0, 0.96, 0.1]}>
          <boxGeometry args={[0.28, 0.06, 0.04]} />
          <meshStandardMaterial
            color="#ffdfaa"
            emissive="#ffba5a"
            emissiveIntensity={1.5}
          />
        </mesh>
      </group>

      <group position={[0, 0.25, 7.05]}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[CABIN_RADIUS - 0.02, CABIN_RADIUS - 0.02, 0.14, 36]} />
          <meshStandardMaterial color="#ded9cf" roughness={0.55} />
        </mesh>
        <mesh position={[0, -0.05, -0.08]}>
          <boxGeometry args={[0.76, 1.82, 0.04]} />
          <meshStandardMaterial color="#1f2937" roughness={0.45} metalness={0.25} />
        </mesh>
      </group>

      <group name="ModernPassengerSeats">
        <instancedMesh
          ref={panInstRef}
          args={[seatGeos.seatPanGeo, undefined, totalSeats]}
          castShadow
          receiveShadow
        >
          <meshPhysicalMaterial
            map={seatTexture}
            roughness={0.58}
            metalness={0.05}
            sheen={0.35}
            sheenRoughness={0.65}
            sheenColor="#64748b"
          />
        </instancedMesh>

        <instancedMesh
          ref={backInstRef}
          args={[seatGeos.backrestGeo, undefined, totalSeats]}
          castShadow
          receiveShadow
        >
          <meshPhysicalMaterial
            map={seatTexture}
            roughness={0.54}
            metalness={0.05}
            sheen={0.4}
            sheenRoughness={0.6}
            sheenColor="#7c93b5"
          />
        </instancedMesh>

        <instancedMesh
          ref={shellInstRef}
          args={[seatGeos.rearShellGeo, undefined, totalSeats]}
          castShadow
          receiveShadow
        >
          <meshStandardMaterial color="#2a3444" roughness={0.32} metalness={0.35} />
        </instancedMesh>

        <instancedMesh
          ref={headrestInstRef}
          args={[seatGeos.headrestGeo, undefined, totalSeats]}
          castShadow
          receiveShadow
        >
          <meshPhysicalMaterial
            color={config.seatAccentColor}
            roughness={0.42}
            metalness={0.06}
            clearcoat={0.18}
            clearcoatRoughness={0.5}
          />
        </instancedMesh>

        <instancedMesh
          ref={screenInstRef}
          args={[seatGeos.screenGeo, undefined, totalSeats]}
        >
          <meshStandardMaterial
            map={screenTexture}
            emissive="#1e3a5f"
            emissiveIntensity={0.45}
            roughness={0.12}
            metalness={0.2}
          />
        </instancedMesh>

        <instancedMesh
          ref={armrestInstRef}
          args={[seatGeos.armrestGeo, undefined, totalSeats * 2]}
          castShadow
        >
          <meshStandardMaterial color="#3b485c" roughness={0.28} metalness={0.48} />
        </instancedMesh>

        <instancedMesh
          ref={legInstRef}
          args={[seatGeos.legGeo, undefined, totalSeats * 2]}
          castShadow
        >
          <meshStandardMaterial color="#94a3b8" roughness={0.24} metalness={0.86} />
        </instancedMesh>
      </group>

      {config.showOccupants !== false && (
        <CabinOccupants
          rowZPositions={rowZPositions}
          seatXOffsets={seatXOffsets}
          liveryAccentColor={liveryAccentColor}
        />
      )}
    </group>
  );
}
