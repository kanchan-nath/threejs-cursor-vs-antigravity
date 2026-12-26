import { useEffect, useMemo } from "react";
import * as THREE from "three";
import type { LampMaterialsBundle } from "../materials";

interface LampProps {
  materials: LampMaterialsBundle;
  castShadow: boolean;
}

export function HaloSconce({ materials, castShadow }: LampProps) {
  const dishGeo = useMemo(() => {
    const pts = [
      new THREE.Vector2(0, 0.002),
      new THREE.Vector2(0.065, 0.01),
      new THREE.Vector2(0.135, 0.032),
      new THREE.Vector2(0.182, 0.064),
      new THREE.Vector2(0.185, 0.072),
      new THREE.Vector2(0.178, 0.074),
      new THREE.Vector2(0.13, 0.04),
      new THREE.Vector2(0.062, 0.018),
      new THREE.Vector2(0, 0.01)
    ];
    return new THREE.LatheGeometry(pts, 64);
  }, []);

  useEffect(() => {
    return () => {
      dishGeo.dispose();
    };
  }, [dishGeo]);

  const haloIntensity = 4.6 * materials.lightFactor;
  const wallWashIntensity = 3.2 * materials.lightFactor;

  return (
    <group position={[0, 1.24, -1.62]}>
      {/* Wall backplate mounted flush against rear plaster wall (z = -1.65) */}
      <mesh rotation={[Math.PI / 2, 0, 0]} material={materials.darkDetail} castShadow={castShadow} receiveShadow>
        <cylinderGeometry args={[0.075, 0.08, 0.03, 40]} />
      </mesh>

      {/* Stand-off stem */}
      <mesh position={[0, 0, 0.065]} rotation={[Math.PI / 2, 0, 0]} material={materials.metal} castShadow={castShadow}>
        <cylinderGeometry args={[0.014, 0.014, 0.12, 24]} />
      </mesh>

      {/* Tilted concave reflector dish */}
      <group position={[0, 0, 0.11]} rotation={[Math.PI / 2 - 0.12, 0, 0]}>
        <mesh geometry={dishGeo} material={materials.shade} castShadow={castShadow} receiveShadow />

        {/* Brass shield cap and glowing opal capsule */}
        <mesh position={[0, 0.09, 0]} material={materials.diffuser}>
          <cylinderGeometry args={[0.038, 0.038, 0.032, 32]} />
        </mesh>
        <mesh position={[0, 0.112, 0]} material={materials.metal} castShadow={castShadow}>
          <cylinderGeometry args={[0.044, 0.044, 0.014, 32]} />
        </mesh>
      </group>

      {/* Reflector wash + rear wall halo */}
      <pointLight
        position={[0, 0.02, 0.19]}
        color={materials.lightColor}
        intensity={haloIntensity}
        distance={3.6}
        decay={2}
      />
      <pointLight
        position={[0, 0.04, 0.09]}
        color={materials.lightColor}
        intensity={wallWashIntensity}
        distance={2.8}
        decay={1.9}
        castShadow={castShadow}
        shadow-bias={-0.0004}
      />
    </group>
  );
}
