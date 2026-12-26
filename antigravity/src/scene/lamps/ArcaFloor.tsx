import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import type { LampMaterialsBundle } from "../materials";

interface LampProps {
  materials: LampMaterialsBundle;
  castShadow: boolean;
}

export function ArcaFloor({ materials, castShadow }: LampProps) {
  const spotTarget = useMemo(() => {
    const obj = new THREE.Object3D();
    obj.position.set(0.56, 0, 0);
    return obj;
  }, []);

  const spotRef = useRef<THREE.SpotLight>(null);

  useEffect(() => {
    if (spotRef.current) {
      spotRef.current.target = spotTarget;
    }
  }, [spotTarget]);

  const { archGeo, bellGeo, cordGeo } = useMemo(() => {
    const archCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.56, 0.14, 0),
      new THREE.Vector3(-0.56, 0.94, 0),
      new THREE.Vector3(-0.36, 1.66, 0),
      new THREE.Vector3(0.12, 1.98, 0),
      new THREE.Vector3(0.52, 1.76, 0),
      new THREE.Vector3(0.56, 1.56, 0)
    ]);
    const arch = new THREE.TubeGeometry(archCurve, 80, 0.014, 16, false);

    const bellOuter = new THREE.SplineCurve([
      new THREE.Vector2(0.018, 0.19),
      new THREE.Vector2(0.056, 0.178),
      new THREE.Vector2(0.108, 0.128),
      new THREE.Vector2(0.15, 0.058),
      new THREE.Vector2(0.172, 0)
    ]);
    const bellInner = new THREE.SplineCurve([
      new THREE.Vector2(0.165, 0),
      new THREE.Vector2(0.143, 0.056),
      new THREE.Vector2(0.1, 0.122),
      new THREE.Vector2(0.05, 0.17),
      new THREE.Vector2(0.016, 0.18)
    ]);
    const bell = new THREE.LatheGeometry(
      [...bellOuter.getPoints(22), ...bellInner.getPoints(22)],
      72
    );

    const cordCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.62, 0.025, -0.02),
      new THREE.Vector3(-0.76, 0.012, -0.14),
      new THREE.Vector3(-0.96, 0.008, -0.26)
    ]);
    const cord = new THREE.TubeGeometry(cordCurve, 24, 0.0055, 10, false);

    return { archGeo: arch, bellGeo: bell, cordGeo: cord };
  }, []);

  useEffect(() => {
    return () => {
      archGeo.dispose();
      bellGeo.dispose();
      cordGeo.dispose();
    };
  }, [archGeo, bellGeo, cordGeo]);

  const spotIntensity = 9.5 * materials.lightFactor;
  const pointIntensity = 2.2 * materials.lightFactor;

  return (
    <group>
      <primitive object={spotTarget} />

      {/* Weighted stone & metal base cylinder */}
      <mesh position={[-0.56, 0.065, 0]} material={materials.darkDetail} castShadow={castShadow} receiveShadow>
        <cylinderGeometry args={[0.165, 0.175, 0.13, 48]} />
      </mesh>
      <mesh position={[-0.56, 0.145, 0]} material={materials.metal} castShadow={castShadow}>
        <cylinderGeometry args={[0.042, 0.052, 0.045, 32]} />
      </mesh>

      {/* Rear counterweight sleeve */}
      <mesh position={[-0.56, 0.42, 0]} material={materials.metal} castShadow={castShadow}>
        <cylinderGeometry args={[0.026, 0.026, 0.16, 28]} />
      </mesh>

      {/* Sweeping cantilevered arch */}
      <mesh geometry={archGeo} material={materials.metal} castShadow={castShadow} receiveShadow />

      {/* Suspended swivel & bell shade */}
      <group position={[0.56, 1.36, 0]} rotation={[0, 0, -0.1]}>
        <mesh position={[0, 0.21, 0]} material={materials.metal} castShadow={castShadow}>
          <cylinderGeometry args={[0.02, 0.024, 0.05, 24]} />
        </mesh>
        <mesh geometry={bellGeo} material={materials.shade} castShadow={castShadow} receiveShadow />
        <mesh position={[0, 0.075, 0]} material={materials.diffuser}>
          <sphereGeometry args={[0.052, 24, 18]} />
        </mesh>
        <pointLight
          position={[0, 0.04, 0]}
          color={materials.lightColor}
          intensity={pointIntensity}
          distance={4.2}
          decay={2}
        />
        <spotLight
          ref={spotRef}
          position={[0, 0.09, 0]}
          angle={0.78}
          penumbra={0.72}
          intensity={spotIntensity}
          distance={6.2}
          decay={1.7}
          color={materials.lightColor}
          castShadow={castShadow}
          shadow-bias={-0.0004}
        />
      </group>

      {/* Floor cord */}
      <mesh geometry={cordGeo} material={materials.cord} castShadow={castShadow} />
    </group>
  );
}
