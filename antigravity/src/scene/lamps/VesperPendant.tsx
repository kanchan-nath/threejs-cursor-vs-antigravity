import { useEffect, useMemo } from "react";
import * as THREE from "three";
import type { LampMaterialsBundle } from "../materials";

interface LampProps {
  materials: LampMaterialsBundle;
  castShadow: boolean;
}

export function VesperPendant({ materials, castShadow }: LampProps) {
  const { upperGeo, midGeo, lowerGeo } = useMemo(() => {
    const upperOuter = new THREE.SplineCurve([
      new THREE.Vector2(0.024, 0.14),
      new THREE.Vector2(0.105, 0.128),
      new THREE.Vector2(0.185, 0.092),
      new THREE.Vector2(0.245, 0.035)
    ]);
    const upperInner = new THREE.SplineCurve([
      new THREE.Vector2(0.238, 0.032),
      new THREE.Vector2(0.178, 0.085),
      new THREE.Vector2(0.098, 0.12),
      new THREE.Vector2(0.022, 0.13)
    ]);

    const midPts = [
      new THREE.Vector2(0.13, 0.03),
      new THREE.Vector2(0.205, 0.012),
      new THREE.Vector2(0.228, -0.022),
      new THREE.Vector2(0.22, -0.026),
      new THREE.Vector2(0.198, 0.006),
      new THREE.Vector2(0.126, 0.023)
    ];

    const lowerPts = [
      new THREE.Vector2(0.075, -0.03),
      new THREE.Vector2(0.148, -0.048),
      new THREE.Vector2(0.17, -0.078),
      new THREE.Vector2(0.163, -0.082),
      new THREE.Vector2(0.142, -0.054),
      new THREE.Vector2(0.072, -0.036)
    ];

    return {
      upperGeo: new THREE.LatheGeometry(
        [...upperOuter.getPoints(24), ...upperInner.getPoints(24)],
        80
      ),
      midGeo: new THREE.LatheGeometry(midPts, 80),
      lowerGeo: new THREE.LatheGeometry(lowerPts, 80)
    };
  }, []);

  useEffect(() => {
    return () => {
      upperGeo.dispose();
      midGeo.dispose();
      lowerGeo.dispose();
    };
  }, [upperGeo, midGeo, lowerGeo]);

  const spotIntensity = 9.0 * materials.lightFactor;
  const pointIntensity = 2.8 * materials.lightFactor;

  return (
    <group>
      {/* Ceiling canopy & drop assembly */}
      <mesh position={[0, 2.38, 0]} material={materials.metal} castShadow={castShadow}>
        <cylinderGeometry args={[0.07, 0.07, 0.035, 36]} />
      </mesh>
      <mesh position={[0, 1.88, 0]} material={materials.cord}>
        <cylinderGeometry args={[0.0045, 0.0045, 1.0, 12]} />
      </mesh>
      <mesh position={[0, 1.37, 0]} material={materials.metal} castShadow={castShadow}>
        <cylinderGeometry args={[0.022, 0.028, 0.06, 28]} />
      </mesh>

      {/* Tiered louvre cluster */}
      <group position={[0, 1.2, 0]}>
        <mesh geometry={upperGeo} material={materials.shade} castShadow={castShadow} receiveShadow />
        <mesh geometry={midGeo} material={materials.metal} castShadow={castShadow} receiveShadow />
        <mesh geometry={lowerGeo} material={materials.shade} castShadow={castShadow} receiveShadow />

        {/* Inner blown-glass ovoid diffuser */}
        <mesh position={[0, 0.01, 0]} scale={[1, 1.22, 1]} material={materials.diffuser}>
          <sphereGeometry args={[0.078, 32, 24]} />
        </mesh>

        {/* Multi-directional inner glow + floor/table pool */}
        <pointLight
          position={[0, -0.01, 0]}
          color={materials.lightColor}
          intensity={pointIntensity}
          distance={4.5}
          decay={2}
        />
        <spotLight
          position={[0, 0.03, 0]}
          angle={0.86}
          penumbra={0.75}
          intensity={spotIntensity}
          distance={5.5}
          decay={1.7}
          color={materials.lightColor}
          castShadow={castShadow}
          shadow-bias={-0.0004}
        />
      </group>
    </group>
  );
}
