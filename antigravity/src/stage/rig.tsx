import { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer, OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import type { CameraPreset } from "../content/catalog";
import type { CameraIntent, QualityTier } from "../app/state";

interface CameraRigProps {
  preset: CameraPreset;
  cameraIntent: CameraIntent;
  cameraResetSeq: number;
  reducedMotion: boolean;
  onSettled: () => void;
  onUserOrbit: () => void;
}

export function CameraRig({
  preset,
  cameraIntent,
  cameraResetSeq,
  reducedMotion,
  onSettled,
  onUserOrbit
}: CameraRigProps) {
  const controlsRef = useRef<OrbitControlsImpl | null>(null);
  const { camera, size } = useThree();
  const initializedRef = useRef(false);

  const { goalPos, goalTarget } = useMemo(() => {
    const isNarrow = size.width < 768;
    const aspect = size.width / Math.max(1, size.height);
    const portraitScale = isNarrow && aspect < 0.85 ? 1.18 : 1;

    const targetVec = new THREE.Vector3(
      isNarrow ? 0 : preset.target[0],
      isNarrow ? preset.target[1] - 0.14 : preset.target[1],
      preset.target[2]
    );

    const posOffset = new THREE.Vector3(
      preset.position[0] - preset.target[0],
      preset.position[1] - preset.target[1],
      preset.position[2] - preset.target[2]
    ).multiplyScalar(portraitScale);

    const posVec = targetVec.clone().add(posOffset);
    return { goalPos: posVec, goalTarget: targetVec };
  }, [preset, size.width, size.height]);

  useEffect(() => {
    if (!initializedRef.current) {
      initializedRef.current = true;
      if (!reducedMotion && cameraIntent === "intro") {
        camera.position.set(
          goalPos.x + preset.introOffset[0],
          goalPos.y + preset.introOffset[1],
          goalPos.z + preset.introOffset[2]
        );
      } else {
        camera.position.copy(goalPos);
      }
      if (controlsRef.current) {
        controlsRef.current.target.copy(goalTarget);
        controlsRef.current.update();
      }
    }
  }, [camera, cameraIntent, goalPos, goalTarget, preset.introOffset, reducedMotion]);

  useEffect(() => {
    if (reducedMotion && (cameraIntent === "intro" || cameraIntent === "frame")) {
      camera.position.copy(goalPos);
      if (controlsRef.current) {
        controlsRef.current.target.copy(goalTarget);
        controlsRef.current.update();
      }
      onSettled();
    }
  }, [
    camera,
    cameraIntent,
    cameraResetSeq,
    goalPos,
    goalTarget,
    onSettled,
    reducedMotion
  ]);

  useFrame((_, delta) => {
    if (cameraIntent !== "intro" && cameraIntent !== "frame") return;
    if (reducedMotion) return;

    const controls = controlsRef.current;
    if (!controls) return;

    const speed = cameraIntent === "intro" ? 3.2 : 5.6;
    const clampedDelta = Math.min(delta, 0.05);

    camera.position.x = THREE.MathUtils.damp(camera.position.x, goalPos.x, speed, clampedDelta);
    camera.position.y = THREE.MathUtils.damp(camera.position.y, goalPos.y, speed, clampedDelta);
    camera.position.z = THREE.MathUtils.damp(camera.position.z, goalPos.z, speed, clampedDelta);

    controls.target.x = THREE.MathUtils.damp(controls.target.x, goalTarget.x, speed, clampedDelta);
    controls.target.y = THREE.MathUtils.damp(controls.target.y, goalTarget.y, speed, clampedDelta);
    controls.target.z = THREE.MathUtils.damp(controls.target.z, goalTarget.z, speed, clampedDelta);

    controls.update();

    if (
      camera.position.distanceTo(goalPos) < 0.005 &&
      controls.target.distanceTo(goalTarget) < 0.005
    ) {
      camera.position.copy(goalPos);
      controls.target.copy(goalTarget);
      controls.update();
      onSettled();
    }
  });

  return (
    <OrbitControls
      ref={controlsRef}
      makeDefault
      enableDamping
      dampingFactor={0.07}
      enablePan={false}
      minDistance={preset.minDistance}
      maxDistance={preset.maxDistance}
      minPolarAngle={0.22}
      maxPolarAngle={preset.maxPolarAngle}
      onStart={onUserOrbit}
    />
  );
}

interface ShowroomEnvironmentProps {
  quality: QualityTier;
}

export function ShowroomEnvironment({ quality }: ShowroomEnvironmentProps) {
  const shadowSize = quality === "high" ? 2048 : 1024;

  return (
    <>
      <color attach="background" args={["#15171A"]} />
      <fog attach="fog" args={["#15171A", 7.5, 17.5]} />

      {/* Quiet architectural base fill so dark plaster and metal edges remain legible */}
      <ambientLight intensity={0.22} color="#D8DCE4" />
      <hemisphereLight args={["#C4CCD8", "#181A1E", 0.28]} />

      <directionalLight
        position={[-3.2, 4.8, 3.4]}
        intensity={0.58}
        color="#DCE2EB"
        castShadow
        shadow-mapSize-width={shadowSize}
        shadow-mapSize-height={shadowSize}
        shadow-camera-near={0.5}
        shadow-camera-far={14}
        shadow-camera-left={-3}
        shadow-camera-right={3}
        shadow-camera-top={3.5}
        shadow-camera-bottom={-1.5}
        shadow-bias={-0.0003}
      />

      {quality === "high" && (
        <directionalLight position={[3.6, 2.2, -1.2]} intensity={0.25} color="#A6B4C6" />
      )}

      {/* Procedural studio softbox reflections (no external HDR network calls) */}
      <Environment resolution={quality === "high" ? 256 : 128}>
        <Lightformer
          form="rect"
          intensity={1.6}
          color="#EAECEF"
          position={[-3.5, 3.5, 2.5]}
          scale={[4, 3, 1]}
          target={[0, 1, 0]}
        />
        <Lightformer
          form="rect"
          intensity={0.9}
          color="#D8D2C8"
          position={[4, 2, -1]}
          scale={[3, 4, 1]}
          target={[0, 1, 0]}
        />
        <Lightformer
          form="ring"
          intensity={0.65}
          color="#F0ECE3"
          position={[0, 5, 0]}
          rotation={[Math.PI / 2, 0, 0]}
          scale={[3.5, 3.5, 1]}
        />
      </Environment>

      {/* Honed dark plaster floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[28, 28]} />
        <meshStandardMaterial color="#1B1E23" roughness={0.86} metalness={0.05} />
      </mesh>

      {/* Rear architectural plaster wall (catches sconce halo and cast shadows) */}
      <mesh position={[0, 3.2, -1.65]} receiveShadow>
        <planeGeometry args={[28, 7]} />
        <meshStandardMaterial color="#1F2227" roughness={0.92} metalness={0.03} />
      </mesh>
    </>
  );
}
