import { useMemo } from 'react';

const FLOOR_Y = -0.68;

const SKIN_TONES = [
  '#f2c9ac',
  '#e0ac8b',
  '#c68b67',
  '#8d5534',
  '#edd0b8',
  '#b57854',
];

const OUTFIT_COLORS = [
  '#2d3748',
  '#7c6350',
  '#1e3a5f',
  '#3f4e41',
  '#642c38',
  '#d8d2c7',
  '#374151',
  '#4b5563',
];

const TROUSER_COLORS = ['#181f2c', '#262f3d', '#2b2824', '#1f2937'];
const HAIR_COLORS = ['#1a1614', '#3b2820', '#5c4028', '#8c6943', '#2a2a2e'];

function seeded(n) {
  const x = Math.sin(n * 91.345 + 17.13) * 43758.5453;
  return x - Math.floor(x);
}

function SeatedPassenger({ spec }) {
  return (
    <group position={[spec.x, 0, spec.z]} scale={[1, spec.scaleY, 1]}>
      {/* Pelvis / Lower Hip resting flush on seat pan */}
      <mesh position={[0, -0.24, -0.02]} castShadow>
        <capsuleGeometry args={[0.088, 0.08, 6, 12]} />
        <meshStandardMaterial color={spec.trouserColor} roughness={0.78} />
      </mesh>

      {/* Left & Right Thighs resting on seat cushion */}
      {[-0.068, 0.068].map((lx, idx) => (
        <group key={`leg-${idx}`} position={[lx, 0, 0]}>
          <mesh position={[0, -0.255, 0.11]} rotation={[Math.PI / 2 - 0.05, 0, 0]} castShadow>
            <capsuleGeometry args={[0.052, 0.19, 6, 12]} />
            <meshStandardMaterial color={spec.trouserColor} roughness={0.78} />
          </mesh>
          <mesh position={[0, -0.45, 0.215]} rotation={[0.06, 0, 0]} castShadow>
            <capsuleGeometry args={[0.042, 0.24, 6, 12]} />
            <meshStandardMaterial color={spec.trouserColor} roughness={0.78} />
          </mesh>
          <mesh position={[0, FLOOR_Y + 0.025, 0.24]} castShadow>
            <boxGeometry args={[0.068, 0.045, 0.13]} />
            <meshStandardMaterial color="#151922" roughness={0.42} metalness={0.15} />
          </mesh>
        </group>
      ))}

      {/* Reclined Torso resting comfortably against ergonomic backrest */}
      <group position={[0, -0.03, -0.085]} rotation={[-0.14, 0, 0]}>
        <mesh position={[0, 0.01, 0]} scale={[1.18, 1.0, 0.72]} castShadow>
          <capsuleGeometry args={[0.105, 0.22, 8, 14]} />
          <meshStandardMaterial color={spec.outfitColor} roughness={0.68} />
        </mesh>

        <mesh position={[0, 0.16, 0.01]} rotation={[0.15, 0, 0]} castShadow>
          <cylinderGeometry args={[0.056, 0.092, 0.07, 14]} />
          <meshStandardMaterial color={spec.outfitColor} roughness={0.68} />
        </mesh>

        <mesh position={[0, 0.215, 0.005]} castShadow>
          <cylinderGeometry args={[0.036, 0.042, 0.075, 12]} />
          <meshStandardMaterial color={spec.skinColor} roughness={0.55} />
        </mesh>

        {/* Head & Hair */}
        <group position={[0, 0.305, 0.018]} rotation={[spec.headPitch, spec.headYaw, 0]}>
          <mesh scale={[0.88, 1.04, 0.94]} castShadow>
            <sphereGeometry args={[0.086, 18, 16]} />
            <meshStandardMaterial color={spec.skinColor} roughness={0.52} />
          </mesh>

          <mesh position={[0, 0.025, -0.015]} scale={[0.92, 0.92, 0.98]} castShadow>
            <sphereGeometry args={[0.086, 16, 14, 0, Math.PI * 2, 0, Math.PI * 0.62]} />
            <meshStandardMaterial color={spec.hairColor} roughness={0.78} />
          </mesh>
          {spec.hairStyle === 'bob' && (
            <mesh position={[0, -0.02, -0.028]} scale={[0.96, 1.15, 0.85]} castShadow>
              <cylinderGeometry args={[0.078, 0.085, 0.11, 14, 1, false, Math.PI * 0.45, Math.PI * 1.1]} />
              <meshStandardMaterial color={spec.hairColor} roughness={0.78} />
            </mesh>
          )}
          {spec.hairStyle === 'bun' && (
            <mesh position={[0, 0.04, -0.088]} castShadow>
              <sphereGeometry args={[0.038, 12, 12]} />
              <meshStandardMaterial color={spec.hairColor} roughness={0.76} />
            </mesh>
          )}
        </group>

        {/* Left & Right Arms */}
        {[-1, 1].map((side) => (
          <group key={`arm-${side}`} position={[side * 0.135, 0.125, 0.01]}>
            <mesh position={[0, -0.095, 0.025]} rotation={[0.25, 0, side * -0.08]} castShadow>
              <capsuleGeometry args={[0.034, 0.14, 6, 10]} />
              <meshStandardMaterial color={spec.outfitColor} roughness={0.68} />
            </mesh>
            <mesh
              position={[side * -0.015, -0.185, 0.125]}
              rotation={[spec.hasTablet ? 1.18 : 1.48, 0, side * 0.12]}
              castShadow
            >
              <capsuleGeometry args={[0.028, 0.14, 6, 10]} />
              <meshStandardMaterial color={spec.outfitColor} roughness={0.68} />
            </mesh>
            <mesh position={[side * -0.025, -0.195, 0.215]} castShadow>
              <sphereGeometry args={[0.024, 10, 10]} />
              <meshStandardMaterial color={spec.skinColor} roughness={0.55} />
            </mesh>
          </group>
        ))}

        {/* Optional sleek modern glowing tablet */}
        {spec.hasTablet && (
          <group position={[0, -0.15, 0.25]} rotation={[-0.68, 0, 0]}>
            <mesh castShadow>
              <boxGeometry args={[0.13, 0.008, 0.092]} />
              <meshStandardMaterial color="#1e293b" roughness={0.3} metalness={0.6} />
            </mesh>
            <mesh position={[0, 0.005, 0]} rotation={[-Math.PI / 2, 0, 0]}>
              <planeGeometry args={[0.118, 0.08]} />
              <meshStandardMaterial
                color="#dbeafe"
                emissive="#60a5fa"
                emissiveIntensity={0.6}
                roughness={0.15}
              />
            </mesh>
          </group>
        )}
      </group>
    </group>
  );
}

/**
 * Tailored modern flight attendant standing gracefully in the aisle
 * alongside a brushed-aluminum cabin service cart, facing forward (+Z) toward the camera.
 */
function FlightAttendant({ position, accentColor }) {
  return (
    <group position={position} name="CabinFlightAttendant">
      <group position={[0.09, 0, 0.16]} rotation={[0, 0.16, 0]}>
        {[-0.062, 0.062].map((fx, i) => (
          <group key={`fa-leg-${i}`} position={[fx, 0, i === 0 ? 0.02 : -0.015]}>
            <mesh position={[0, 0.028, 0.02]} castShadow>
              <boxGeometry args={[0.06, 0.048, 0.135]} />
              <meshStandardMaterial color="#111827" roughness={0.28} metalness={0.25} />
            </mesh>
            <mesh position={[0, 0.24, 0]} castShadow>
              <capsuleGeometry args={[0.036, 0.36, 6, 12]} />
              <meshStandardMaterial color="#1f2937" roughness={0.7} />
            </mesh>
          </group>
        ))}

        <mesh position={[0, 0.62, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[0.095, 0.118, 0.44, 18]} />
          <meshStandardMaterial color="#12233d" roughness={0.58} metalness={0.05} />
        </mesh>

        <mesh position={[0, 0.96, 0]} scale={[1.12, 1.0, 0.72]} castShadow>
          <cylinderGeometry args={[0.112, 0.092, 0.34, 18]} />
          <meshStandardMaterial color="#162b4a" roughness={0.5} metalness={0.06} />
        </mesh>

        <mesh position={[0, 1.04, 0.062]} rotation={[0.1, 0, 0]}>
          <boxGeometry args={[0.07, 0.16, 0.03]} />
          <meshStandardMaterial color="#f8fafc" roughness={0.45} />
        </mesh>

        <mesh position={[0, 1.135, 0.01]} rotation={[0.16, 0, 0]} castShadow>
          <torusGeometry args={[0.052, 0.018, 10, 20]} />
          <meshStandardMaterial color={accentColor} roughness={0.32} metalness={0.12} />
        </mesh>
        <mesh position={[0.02, 1.07, 0.072]} rotation={[0.12, 0, -0.22]}>
          <boxGeometry args={[0.032, 0.11, 0.012]} />
          <meshStandardMaterial color="#38bdf8" roughness={0.35} />
        </mesh>

        <mesh position={[-0.062, 1.05, 0.075]}>
          <boxGeometry args={[0.028, 0.012, 0.008]} />
          <meshStandardMaterial color="#fbbf24" roughness={0.22} metalness={0.9} />
        </mesh>

        <mesh position={[0, 1.18, 0.005]} castShadow>
          <cylinderGeometry args={[0.033, 0.038, 0.08, 12]} />
          <meshStandardMaterial color="#e6b89c" roughness={0.52} />
        </mesh>

        <group position={[0, 1.285, 0.012]} rotation={[0.04, -0.08, 0]}>
          <mesh scale={[0.85, 1.04, 0.92]} castShadow>
            <sphereGeometry args={[0.084, 20, 16]} />
            <meshStandardMaterial color="#e6b89c" roughness={0.5} />
          </mesh>
          <mesh position={[0, 0.024, -0.012]} scale={[0.9, 0.92, 0.98]} castShadow>
            <sphereGeometry args={[0.084, 18, 14, 0, Math.PI * 2, 0, Math.PI * 0.65]} />
            <meshStandardMaterial color="#2b1e18" roughness={0.68} />
          </mesh>
          <mesh position={[0, 0.015, -0.09]} castShadow>
            <sphereGeometry args={[0.042, 14, 14]} />
            <meshStandardMaterial color="#2b1e18" roughness={0.68} />
          </mesh>
        </group>

        {/* Left Arm */}
        <group position={[-0.135, 1.09, 0]}>
          <mesh position={[-0.01, -0.11, -0.02]} rotation={[-0.22, 0, -0.08]} castShadow>
            <capsuleGeometry args={[0.03, 0.17, 6, 10]} />
            <meshStandardMaterial color="#162b4a" roughness={0.5} />
          </mesh>
          <mesh position={[-0.01, -0.25, -0.11]} rotation={[-0.95, 0, 0]} castShadow>
            <capsuleGeometry args={[0.025, 0.16, 6, 10]} />
            <meshStandardMaterial color="#162b4a" roughness={0.5} />
          </mesh>
          <mesh position={[-0.01, -0.3, -0.2]} castShadow>
            <sphereGeometry args={[0.022, 10, 10]} />
            <meshStandardMaterial color="#e6b89c" roughness={0.52} />
          </mesh>
        </group>

        {/* Right Arm */}
        <group position={[0.135, 1.09, 0]}>
          <mesh position={[0.01, -0.11, 0.02]} rotation={[0.24, 0, 0.1]} castShadow>
            <capsuleGeometry args={[0.03, 0.17, 6, 10]} />
            <meshStandardMaterial color="#162b4a" roughness={0.5} />
          </mesh>
          <mesh position={[-0.01, -0.23, 0.115]} rotation={[1.05, 0, -0.18]} castShadow>
            <capsuleGeometry args={[0.025, 0.16, 6, 10]} />
            <meshStandardMaterial color="#162b4a" roughness={0.5} />
          </mesh>
          <mesh position={[-0.03, -0.21, 0.21]} castShadow>
            <sphereGeometry args={[0.022, 10, 10]} />
            <meshStandardMaterial color="#e6b89c" roughness={0.52} />
          </mesh>
        </group>
      </group>

      {/* Modern Brushed-Aluminum & Slate Cabin Beverage Trolley */}
      <group position={[-0.12, 0, -0.34]} rotation={[0, 0.04, 0]}>
        {[
          [-0.11, -0.22],
          [0.11, -0.22],
          [-0.11, 0.22],
          [0.11, 0.22],
        ].map(([wx, wz], idx) => (
          <mesh key={`wheel-${idx}`} position={[wx, 0.032, wz]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.032, 0.032, 0.025, 12]} />
            <meshStandardMaterial color="#1f2937" roughness={0.6} />
          </mesh>
        ))}

        <mesh position={[0, 0.45, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.29, 0.78, 0.56]} />
          <meshStandardMaterial color="#273244" roughness={0.34} metalness={0.55} />
        </mesh>

        <mesh position={[0, 0.855, 0]} castShadow>
          <boxGeometry args={[0.31, 0.035, 0.58]} />
          <meshStandardMaterial color="#cbd5e1" roughness={0.22} metalness={0.85} />
        </mesh>
        <mesh position={[0, 0.89, 0.27]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.012, 0.012, 0.27, 12]} />
          <meshStandardMaterial color="#e2e8f0" roughness={0.2} metalness={0.9} />
        </mesh>

        <mesh position={[-0.06, 0.94, -0.08]} castShadow>
          <cylinderGeometry args={[0.042, 0.052, 0.14, 16]} />
          <meshStandardMaterial color="#cbd5e1" roughness={0.18} metalness={0.92} />
        </mesh>
        {[0.06, 0.06].map((gx, i) => (
          <mesh key={`glass-${i}`} position={[gx, 0.91, -0.14 + i * 0.14]}>
            <cylinderGeometry args={[0.024, 0.02, 0.075, 14]} />
            <meshPhysicalMaterial
              color="#e0f2fe"
              roughness={0.05}
              transparent
              opacity={0.62}
              clearcoat={1}
            />
          </mesh>
        ))}
      </group>
    </group>
  );
}

export function CabinOccupants({
  rowZPositions,
  seatXOffsets,
  liveryAccentColor = '#134a94',
}) {
  const passengers = useMemo(() => {
    const list = [];
    const hairStyles = ['short', 'bob', 'bun', 'parted'];

    rowZPositions.forEach((rz, rIdx) => {
      seatXOffsets.forEach((sx, sIdx) => {
        const seedIdx = rIdx * 13 + sIdx * 7 + 3;
        const r1 = seeded(seedIdx);
        const r2 = seeded(seedIdx + 1);
        const r3 = seeded(seedIdx + 2);
        const r4 = seeded(seedIdx + 3);

        // Keep starboard Hero Entry Window lane (z = +1.3, x > 0) completely clear
        if (Math.abs(rz - 1.3) < 0.25 && sx > 0) {
          return;
        }
        if (r1 > 0.74) {
          return;
        }

        list.push({
          id: `pax-${rIdx}-${sIdx}`,
          x: sx,
          z: rz,
          skinColor: SKIN_TONES[Math.floor(r2 * SKIN_TONES.length) % SKIN_TONES.length],
          outfitColor: OUTFIT_COLORS[Math.floor(r3 * OUTFIT_COLORS.length) % OUTFIT_COLORS.length],
          trouserColor: TROUSER_COLORS[Math.floor(r4 * TROUSER_COLORS.length) % TROUSER_COLORS.length],
          hairColor: HAIR_COLORS[Math.floor(seeded(seedIdx + 5) * HAIR_COLORS.length) % HAIR_COLORS.length],
          hairStyle: hairStyles[Math.floor(seeded(seedIdx + 6) * hairStyles.length) % hairStyles.length],
          headYaw: (r2 - 0.5) * 0.45,
          headPitch: (r3 - 0.45) * 0.16,
          hasTablet: r4 > 0.76,
          scaleY: 0.96 + r1 * 0.08,
        });
      });
    });

    return list;
  }, [rowZPositions, seatXOffsets]);

  return (
    <group name="CabinPassengersAndCrew">
      {passengers.map((spec) => (
        <SeatedPassenger key={spec.id} spec={spec} />
      ))}

      <FlightAttendant
        position={[-0.04, FLOOR_Y + 0.01, -2.35]}
        accentColor={liveryAccentColor}
      />
    </group>
  );
}
