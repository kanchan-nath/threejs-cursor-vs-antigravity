import { useEffect, useMemo } from "react";
import * as THREE from "three";
import {
  getMetalFinish,
  getShadeFinish,
  getWarmthPreset,
  type LampOptions
} from "../content/catalog";

export interface LampMaterialsBundle {
  shade: THREE.MeshPhysicalMaterial;
  metal: THREE.MeshStandardMaterial;
  darkDetail: THREE.MeshStandardMaterial;
  cord: THREE.MeshStandardMaterial;
  diffuser: THREE.MeshStandardMaterial;
  lightColor: string;
  lightFactor: number;
}

export function useLampMaterials(options: LampOptions): LampMaterialsBundle {
  const shadeMeta = getShadeFinish(options.shade);
  const metalMeta = getMetalFinish(options.metal);
  const warmthMeta = getWarmthPreset(options.warmth);

  const lightFactor = options.power ? Math.max(0.15, options.dimmer / 100) : 0;

  const bundle = useMemo(() => {
    const shade = new THREE.MeshPhysicalMaterial({
      color: shadeMeta.color,
      roughness: shadeMeta.roughness,
      metalness: shadeMeta.metalness,
      transmission: shadeMeta.transmission,
      thickness: shadeMeta.transmission > 0 ? 0.08 : 0,
      ior: 1.46,
      clearcoat: shadeMeta.id === "opal" ? 0.25 : 0.08,
      clearcoatRoughness: 0.25,
      emissive: new THREE.Color(warmthMeta.emissiveColor),
      emissiveIntensity: shadeMeta.emissiveBoost * lightFactor * 0.72,
      side: THREE.DoubleSide
    });

    const metal = new THREE.MeshStandardMaterial({
      color: metalMeta.color,
      roughness: metalMeta.roughness,
      metalness: metalMeta.metalness,
      envMapIntensity: 1.38
    });

    const darkDetail = new THREE.MeshStandardMaterial({
      color: "#1B1D21",
      roughness: 0.58,
      metalness: 0.35
    });

    const cord = new THREE.MeshStandardMaterial({
      color: "#232220",
      roughness: 0.88,
      metalness: 0.05
    });

    const diffuser = new THREE.MeshStandardMaterial({
      color: "#F8F4EC",
      roughness: 0.3,
      metalness: 0.0,
      emissive: new THREE.Color(warmthMeta.emissiveColor),
      emissiveIntensity: lightFactor * 1.65
    });

    return {
      shade,
      metal,
      darkDetail,
      cord,
      diffuser,
      lightColor: warmthMeta.color,
      lightFactor
    };
  }, [
    shadeMeta.id,
    shadeMeta.color,
    shadeMeta.roughness,
    shadeMeta.metalness,
    shadeMeta.transmission,
    shadeMeta.emissiveBoost,
    metalMeta.color,
    metalMeta.roughness,
    metalMeta.metalness,
    warmthMeta.color,
    warmthMeta.emissiveColor,
    lightFactor
  ]);

  useEffect(() => {
    return () => {
      bundle.shade.dispose();
      bundle.metal.dispose();
      bundle.darkDetail.dispose();
      bundle.cord.dispose();
      bundle.diffuser.dispose();
    };
  }, [bundle]);

  return bundle;
}
