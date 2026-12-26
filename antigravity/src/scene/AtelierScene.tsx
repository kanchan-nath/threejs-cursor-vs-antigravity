import { useEffect } from "react";
import type { ThreeEvent } from "@react-three/fiber";
import {
  getLampById,
  type LampId,
  type LampOptions
} from "../content/catalog";
import type { QualityTier } from "../app/state";
import { useLampMaterials } from "./materials";
import { SolisTable } from "./lamps/SolisTable";
import { ArcaFloor } from "./lamps/ArcaFloor";
import { VesperPendant } from "./lamps/VesperPendant";
import { CantoDesk } from "./lamps/CantoDesk";
import { HaloSconce } from "./lamps/HaloSconce";

interface AtelierSceneProps {
  selectedId: LampId;
  hoveredId: LampId | null;
  options: LampOptions;
  quality: QualityTier;
  onHover: (id: LampId | null) => void;
  onSelect: (id: LampId) => void;
}

export function AtelierScene({
  selectedId,
  hoveredId,
  options,
  quality,
  onHover,
  onSelect
}: AtelierSceneProps) {
  const lampSpec = getLampById(selectedId);
  const materials = useLampMaterials(options);
  const castShadow = true;
  const isHovered = hoveredId === selectedId;

  useEffect(() => {
    document.body.style.cursor = isHovered ? "pointer" : "auto";
    return () => {
      document.body.style.cursor = "auto";
    };
  }, [isHovered]);

  const handlePointerOver = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    onHover(selectedId);
  };

  const handlePointerOut = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    onHover(null);
  };

  const handleClick = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    onSelect(selectedId);
  };

  const showTablePlinth =
    selectedId === "solis-table" || selectedId === "canto-desk";
  const showFloorGuideRing =
    selectedId === "arca-floor" || selectedId === "vesper-pendant";

  return (
    <group>
      {/* Architectural plinth for table & desk pieces */}
      {showTablePlinth && (
        <group position={[0, 0.04, 0]}>
          <mesh receiveShadow castShadow={quality === "high"}>
            <cylinderGeometry
              args={[lampSpec.plinthRadius, lampSpec.plinthRadius + 0.015, 0.08, 64]}
            />
            <meshStandardMaterial color="#23262C" roughness={0.78} metalness={0.08} />
          </mesh>
          <mesh position={[0, 0.0405, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <ringGeometry args={[lampSpec.plinthRadius - 0.012, lampSpec.plinthRadius - 0.004, 64]} />
            <meshBasicMaterial
              color={isHovered ? "#D8A86E" : "#3A3E46"}
              transparent
              opacity={isHovered ? 0.65 : 0.35}
            />
          </mesh>
        </group>
      )}

      {/* Subtle architectural floor reveal ring for floor & pendant pieces */}
      {showFloorGuideRing && (
        <mesh position={[0, 0.002, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[lampSpec.plinthRadius - 0.01, lampSpec.plinthRadius, 72]} />
          <meshBasicMaterial
            color={isHovered ? "#D8A86E" : "#2D3138"}
            transparent
            opacity={isHovered ? 0.65 : 0.45}
          />
        </mesh>
      )}

      {/* Interactive lamp group */}
      <group
        onPointerOver={handlePointerOver}
        onPointerOut={handlePointerOut}
        onClick={handleClick}
      >
        {selectedId === "solis-table" && (
          <SolisTable key="solis-table" materials={materials} castShadow={castShadow} />
        )}
        {selectedId === "arca-floor" && (
          <ArcaFloor key="arca-floor" materials={materials} castShadow={castShadow} />
        )}
        {selectedId === "vesper-pendant" && (
          <VesperPendant key="vesper-pendant" materials={materials} castShadow={castShadow} />
        )}
        {selectedId === "canto-desk" && (
          <CantoDesk key="canto-desk" materials={materials} castShadow={castShadow} />
        )}
        {selectedId === "halo-sconce" && (
          <HaloSconce key="halo-sconce" materials={materials} castShadow={castShadow} />
        )}
      </group>
    </group>
  );
}
