import { Component, useCallback, useEffect, useState, type ReactNode } from "react";
import { Canvas } from "@react-three/fiber";
import * as THREE from "three";
import { getLampById, type LampId, type LampOptions } from "../content/catalog";
import type { CameraIntent, QualityTier } from "../app/state";
import { AtelierScene } from "../scene/AtelierScene";
import { CameraRig, ShowroomEnvironment } from "./rig";

interface StageProps {
  selectedId: LampId;
  hoveredId: LampId | null;
  options: LampOptions;
  cameraIntent: CameraIntent;
  cameraResetSeq: number;
  quality: QualityTier;
  reducedMotion: boolean;
  onReady: () => void;
  onFail: (message: string) => void;
  onHover: (id: LampId | null) => void;
  onSelect: (id: LampId) => void;
  onCameraSettled: () => void;
  onUserOrbit: () => void;
}

interface ErrorBoundaryProps {
  onError: (msg: string) => void;
  children: ReactNode;
}

class CanvasErrorBoundary extends Component<ErrorBoundaryProps, { hasError: boolean }> {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error: Error) {
    this.props.onError(error.message || "WebGL scene failed to initialize.");
  }

  render() {
    if (this.state.hasError) return null;
    return this.props.children;
  }
}

export function Stage({
  selectedId,
  hoveredId,
  options,
  cameraIntent,
  cameraResetSeq,
  quality,
  reducedMotion,
  onReady,
  onFail,
  onHover,
  onSelect,
  onCameraSettled,
  onUserOrbit
}: StageProps) {
  const [isTabHidden, setIsTabHidden] = useState(() =>
    typeof document !== "undefined" ? document.hidden : false
  );
  const [canvasKey, setCanvasKey] = useState(0);

  const lamp = getLampById(selectedId);

  useEffect(() => {
    const handleVisibility = () => {
      setIsTabHidden(document.hidden);
    };
    document.addEventListener("visibilitychange", handleVisibility);
    return () => document.removeEventListener("visibilitychange", handleVisibility);
  }, []);

  const handleCreated = useCallback(
    ({ gl }: { gl: THREE.WebGLRenderer }) => {
      const dom = gl.domElement;
      const handleLost = (e: Event) => {
        e.preventDefault();
        onFail("Graphics context was lost. Reload the stage to restore 3D rendering.");
      };
      const handleRestored = () => {
        setCanvasKey((k) => k + 1);
        onReady();
      };
      dom.addEventListener("webglcontextlost", handleLost);
      dom.addEventListener("webglcontextrestored", handleRestored);
      onReady();
    },
    [onFail, onReady]
  );

  return (
    <div className="stage-layer" aria-label="Interactive 3D lighting showroom">
      <CanvasErrorBoundary onError={onFail}>
        <Canvas
          key={canvasKey}
          shadows="percentage"
          dpr={quality === "high" ? [1, 2] : [1, 1.25]}
          frameloop={isTabHidden ? "never" : "always"}
          camera={{
            fov: 38,
            near: 0.1,
            far: 45,
            position: lamp.camera.position
          }}
          gl={{
            antialias: true,
            powerPreference: "high-performance",
            toneMapping: THREE.ACESFilmicToneMapping,
            toneMappingExposure: 1.05
          }}
          onCreated={handleCreated}
        >
          <ShowroomEnvironment quality={quality} />
          <CameraRig
            preset={lamp.camera}
            cameraIntent={cameraIntent}
            cameraResetSeq={cameraResetSeq}
            reducedMotion={reducedMotion}
            onSettled={onCameraSettled}
            onUserOrbit={onUserOrbit}
          />
          <AtelierScene
            selectedId={selectedId}
            hoveredId={hoveredId}
            options={options}
            quality={quality}
            onHover={onHover}
            onSelect={onSelect}
          />
        </Canvas>
      </CanvasErrorBoundary>
    </div>
  );
}
