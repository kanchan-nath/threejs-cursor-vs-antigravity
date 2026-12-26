import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import type { LampMaterialsBundle } from "../materials";

interface LampProps {
  materials: LampMaterialsBundle;
  castShadow: boolean;
}

export function CantoDesk({ materials, castShadow }: LampProps) {
  const spotTarget = useMemo(() => {
    const obj = new THREE.Object3D();
    obj.position.set(0.26, 0, 0.04);
    return obj;
  }, []);

  const spotRef = useRef<THREE.SpotLight>(null);

  useEffect(() => {
    if (spotRef.current) {
      spotRef.current.target = spotTarget;
    }
  }, [spotTarget]);

  const { cowlGeo, cordGeo } = useMemo(() => {
    const cowlPts = [
      new THREE.Vector2(0.016, 0.07),
      new THREE.Vector2(0.048, 0.068),
      new THREE.Vector2(0.088, 0.04),
      new THREE.Vector2(0.115, 0),
      new THREE.Vector2(0.11, 0),
      new THREE.Vector2(0.082, 0.036),
      new THREE.Vector2(0.045, 0.061),
      new THREE.Vector2(0.015, 0.063)
    ];
    const cowl = new THREE.LatheGeometry(cowlPts, 48);

    const cordCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.22, 0.012, -0.02),
      new THREE.Vector3(-0.34, 0.008, -0.14),
      new THREE.Vector3(-0.49, -0.03, -0.24),
      new THREE.Vector3(-0.56, -0.075, -0.28)
    ]);
    const cord = new THREE.TubeGeometry(cordCurve, 24, 0.0045, 10, false);

    return { cowlGeo: cowl, cordGeo: cord };
  }, []);

  useEffect(() => {
    return () => {
      cowlGeo.dispose();
      cordGeo.dispose();
    };
  }, [cowlGeo, cordGeo]);

  const spotIntensity = 6.4 * materials.lightFactor;
  const fillIntensity = 1.3 * materials.lightFactor;

  return (
    <group position={[0, 0.08, 0]}>
      <primitive object={spotTarget} />

      {/* Chamfered circular base + rotary dimmer dial */}
      <mesh position={[-0.14, 0.018, 0]} material={materials.metal} castShadow={castShadow} receiveShadow>
        <cylinderGeometry args={[0.105, 0.115, 0.036, 48]} />
      </mesh>
      <mesh position={[-0.14, 0.042, 0.055]} material={materials.darkDetail} castShadow={castShadow}>
        <cylinderGeometry args={[0.016, 0.016, 0.016, 24]} />
      </mesh>

      {/* Base stem & pivot */}
      <mesh position={[-0.14, 0.072, 0]} material={materials.metal} castShadow={castShadow}>
        <cylinderGeometry args={[0.018, 0.022, 0.075, 24]} />
      </mesh>
      <mesh position={[-0.14, 0.108, 0]} rotation={[Math.PI / 2, 0, 0]} material={materials.darkDetail}>
        <cylinderGeometry args={[0.02, 0.02, 0.034, 24]} />
      </mesh>

      {/* Twin parallel lower arms */}
      <group position={[-0.14, 0.108, 0]} rotation={[0, 0, -0.34]}>
        <mesh position={[0, 0.145, 0.011]} material={materials.metal} castShadow={castShadow}>
          <boxGeometry args={[0.011, 0.29, 0.008]} />
        </mesh>
        <mesh position={[0, 0.145, -0.011]} material={materials.metal} castShadow={castShadow}>
          <boxGeometry args={[0.011, 0.29, 0.008]} />
        </mesh>

        {/* Elbow knuckle & rear counterweight fin */}
        <group position={[0, 0.29, 0]} rotation={[0, 0, 1.48]}>
          <mesh rotation={[Math.PI / 2, 0, 0]} material={materials.darkDetail} castShadow={castShadow}>
            <cylinderGeometry args={[0.02, 0.02, 0.038, 24]} />
          </mesh>
          <mesh position={[0, 0.105, 0]} material={materials.metal} castShadow={castShadow}>
            <boxGeometry args={[0.013, 0.34, 0.013]} />
          </mesh>
          <mesh position={[0, -0.068, 0]} material={materials.darkDetail} castShadow={castShadow}>
            <cylinderGeometry args={[0.019, 0.019, 0.055, 24]} />
          </mesh>

          {/* Tilted cowl head */}
          <group position={[0, 0.275, 0]} rotation={[0, 0, -1.36]}>
            <mesh position={[0, 0.072, 0]} material={materials.metal} castShadow={castShadow}>
              <cylinderGeometry args={[0.016, 0.02, 0.032, 24]} />
            </mesh>
            <mesh geometry={cowlGeo} material={materials.shade} castShadow={castShadow} receiveShadow />
            <mesh position={[0, 0.024, 0]} material={materials.diffuser}>
              <cylinderGeometry args={[0.048, 0.052, 0.014, 28]} />
            </mesh>
            <pointLight
              position={[0, 0.01, 0]}
              color={materials.lightColor}
              intensity={fillIntensity}
              distance={2.8}
              decay={2}
            />
            <spotLight
              ref={spotRef}
              position={[0, 0.03, 0]}
              angle={0.76}
              penumbra={0.7}
              intensity={spotIntensity}
              distance={4.2}
              decay={1.8}
              color={materials.lightColor}
              castShadow={castShadow}
              shadow-bias={-0.0004}
            />
          </group>
        </group>
      </group>

      {/* Cord */}
      <mesh geometry={cordGeo} material={materials.cord} castShadow={castShadow} />
    </group>
  );
}
