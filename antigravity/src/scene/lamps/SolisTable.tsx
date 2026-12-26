import { useEffect, useMemo } from "react";
import * as THREE from "three";
import type { LampMaterialsBundle } from "../materials";

interface LampProps {
  materials: LampMaterialsBundle;
  castShadow: boolean;
}

export function SolisTable({ materials, castShadow }: LampProps) {
  const { baseGeo, shadeGeo, cordGeo } = useMemo(() => {
    const basePoints = [
      new THREE.Vector2(0, 0),
      new THREE.Vector2(0.115, 0),
      new THREE.Vector2(0.115, 0.018),
      new THREE.Vector2(0.102, 0.028),
      new THREE.Vector2(0.088, 0.045),
      new THREE.Vector2(0.048, 0.068),
      new THREE.Vector2(0.022, 0.095),
      new THREE.Vector2(0.018, 0.11),
      new THREE.Vector2(0, 0.11)
    ];
    const base = new THREE.LatheGeometry(basePoints, 56);

    const outerCurve = new THREE.SplineCurve([
      new THREE.Vector2(0.022, 0.44),
      new THREE.Vector2(0.088, 0.433),
      new THREE.Vector2(0.165, 0.405),
      new THREE.Vector2(0.224, 0.352),
      new THREE.Vector2(0.252, 0.286)
    ]);
    const innerCurve = new THREE.SplineCurve([
      new THREE.Vector2(0.246, 0.283),
      new THREE.Vector2(0.216, 0.345),
      new THREE.Vector2(0.158, 0.397),
      new THREE.Vector2(0.082, 0.423),
      new THREE.Vector2(0.02, 0.428)
    ]);
    const shadePoints = [...outerCurve.getPoints(28), ...innerCurve.getPoints(28)];
    const shade = new THREE.LatheGeometry(shadePoints, 80);

    const cordCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.07, 0.016, -0.05),
      new THREE.Vector3(-0.18, 0.012, -0.14),
      new THREE.Vector3(-0.31, 0.008, -0.22),
      new THREE.Vector3(-0.46, -0.02, -0.28),
      new THREE.Vector3(-0.56, -0.075, -0.32)
    ]);
    const cord = new THREE.TubeGeometry(cordCurve, 32, 0.005, 10, false);

    return { baseGeo: base, shadeGeo: shade, cordGeo: cord };
  }, []);

  useEffect(() => {
    return () => {
      baseGeo.dispose();
      shadeGeo.dispose();
      cordGeo.dispose();
    };
  }, [baseGeo, shadeGeo, cordGeo]);

  const spotIntensity = 5.8 * materials.lightFactor;
  const fillIntensity = 1.8 * materials.lightFactor;

  return (
    <group position={[0, 0.08, 0]}>
      {/* Turned base */}
      <mesh geometry={baseGeo} material={materials.metal} castShadow={castShadow} receiveShadow />

      {/* Center stem */}
      <mesh position={[0, 0.275, 0]} material={materials.metal} castShadow={castShadow}>
        <cylinderGeometry args={[0.014, 0.016, 0.35, 28]} />
      </mesh>

      {/* Top brass finial */}
      <mesh position={[0, 0.448, 0]} material={materials.metal} castShadow={castShadow}>
        <cylinderGeometry args={[0.026, 0.032, 0.02, 32]} />
      </mesh>

      {/* Spun dome shade */}
      <mesh geometry={shadeGeo} material={materials.shade} castShadow={castShadow} receiveShadow />

      {/* Inner diffuser ring & glowing core */}
      <mesh position={[0, 0.34, 0]} material={materials.diffuser}>
        <sphereGeometry args={[0.052, 28, 20]} />
      </mesh>
      <mesh position={[0, 0.315, 0]} rotation={[Math.PI / 2, 0, 0]} material={materials.metal}>
        <torusGeometry args={[0.085, 0.004, 12, 48]} />
      </mesh>

      {/* Braided cord */}
      <mesh geometry={cordGeo} material={materials.cord} castShadow={castShadow} />

      {/* Illumination */}
      <pointLight
        position={[0, 0.32, 0]}
        color={materials.lightColor}
        intensity={fillIntensity}
        distance={3.6}
        decay={2}
      />
      <spotLight
        position={[0, 0.35, 0]}
        angle={0.95}
        penumbra={0.78}
        intensity={spotIntensity}
        distance={4.8}
        decay={1.8}
        color={materials.lightColor}
        castShadow={castShadow}
        shadow-bias={-0.0004}
      />
    </group>
  );
}
