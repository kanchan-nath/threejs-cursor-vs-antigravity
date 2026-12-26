export type LampId =
  | "solis-table"
  | "arca-floor"
  | "vesper-pendant"
  | "canto-desk"
  | "halo-sconce";

export type ShadeFinishId = "opal" | "aluminum" | "bronze";
export type MetalFinishId = "brass" | "steel" | "nickel";
export type WarmthId = "2700" | "3000" | "4000";

export interface LampOptions {
  shade: ShadeFinishId;
  metal: MetalFinishId;
  warmth: WarmthId;
  power: boolean;
  dimmer: number;
}

export interface CameraPreset {
  position: [number, number, number];
  target: [number, number, number];
  introOffset: [number, number, number];
  minDistance: number;
  maxDistance: number;
  maxPolarAngle: number;
}

export interface LampSpec {
  id: LampId;
  name: string;
  category: string;
  summary: string;
  dimensions: string;
  output: string;
  mountNote: string;
  defaults: LampOptions;
  camera: CameraPreset;
  plinthRadius: number;
}

export interface ShadeFinishMeta {
  id: ShadeFinishId;
  label: string;
  swatch: string;
  color: string;
  roughness: number;
  metalness: number;
  transmission: number;
  emissiveBoost: number;
}

export interface MetalFinishMeta {
  id: MetalFinishId;
  label: string;
  swatch: string;
  color: string;
  roughness: number;
  metalness: number;
}

export interface WarmthMeta {
  id: WarmthId;
  label: string;
  kelvin: number;
  color: string;
  emissiveColor: string;
  swatch: string;
}

export const SHADE_FINISHES: readonly ShadeFinishMeta[] = [
  {
    id: "opal",
    label: "Opal glass",
    swatch: "#EAE6DC",
    color: "#F3EFE6",
    roughness: 0.24,
    metalness: 0.04,
    transmission: 0.55,
    emissiveBoost: 0.42
  },
  {
    id: "aluminum",
    label: "Brushed aluminum",
    swatch: "#B9BDC2",
    color: "#C4C8CE",
    roughness: 0.34,
    metalness: 0.86,
    transmission: 0,
    emissiveBoost: 0.14
  },
  {
    id: "bronze",
    label: "Smoked bronze",
    swatch: "#5A4A3E",
    color: "#4E4036",
    roughness: 0.38,
    metalness: 0.72,
    transmission: 0,
    emissiveBoost: 0.18
  }
];

export const METAL_FINISHES: readonly MetalFinishMeta[] = [
  {
    id: "brass",
    label: "Aged brass",
    swatch: "#C8A26A",
    color: "#C7A066",
    roughness: 0.28,
    metalness: 0.92
  },
  {
    id: "steel",
    label: "Blackened steel",
    swatch: "#2A2D32",
    color: "#34383F",
    roughness: 0.36,
    metalness: 0.86
  },
  {
    id: "nickel",
    label: "Raw nickel",
    swatch: "#C9CCD0",
    color: "#CACDD1",
    roughness: 0.22,
    metalness: 0.94
  }
];

export const WARMTH_PRESETS: readonly WarmthMeta[] = [
  {
    id: "2700",
    label: "2700 K",
    kelvin: 2700,
    color: "#FFAE62",
    emissiveColor: "#FFB976",
    swatch: "#FFAF66"
  },
  {
    id: "3000",
    label: "3000 K",
    kelvin: 3000,
    color: "#FFD1A0",
    emissiveColor: "#FFD7AD",
    swatch: "#FFD09B"
  },
  {
    id: "4000",
    label: "4000 K",
    kelvin: 4000,
    color: "#FFF1E0",
    emissiveColor: "#FFF5EA",
    swatch: "#FFF1DF"
  }
];

export const LAMPS: readonly LampSpec[] = [
  {
    id: "solis-table",
    name: "Solis Table",
    category: "Table luminaire",
    summary:
      "Turned metal plinth and wide spun dome that washes tabletops in glare-free downward light.",
    dimensions: "Ø 34 × 44 cm",
    output: "620 lm · CRI 95",
    mountNote: "Placed on honed basalt plinth",
    defaults: {
      shade: "opal",
      metal: "brass",
      warmth: "2700",
      power: true,
      dimmer: 85
    },
    camera: {
      position: [1.35, 0.95, 2.05],
      target: [0.16, 0.48, 0],
      introOffset: [0.55, 0.35, 0.85],
      minDistance: 1.2,
      maxDistance: 4.5,
      maxPolarAngle: Math.PI * 0.48
    },
    plinthRadius: 0.48
  },
  {
    id: "arca-floor",
    name: "Arca Floor",
    category: "Cantilever floor lamp",
    summary:
      "Weighted cylindrical anchor and parabolic steel arc suspending a deep bell shade over reading seats.",
    dimensions: "118 × 32 × 195 cm",
    output: "980 lm · CRI 95",
    mountNote: "Floor standing with counterweight",
    defaults: {
      shade: "bronze",
      metal: "steel",
      warmth: "2700",
      power: true,
      dimmer: 90
    },
    camera: {
      position: [1.85, 1.48, 3.85],
      target: [0.36, 0.96, 0],
      introOffset: [0.65, 0.35, 1.0],
      minDistance: 2.0,
      maxDistance: 6.4,
      maxPolarAngle: Math.PI * 0.485
    },
    plinthRadius: 0.62
  },
  {
    id: "vesper-pendant",
    name: "Vesper Pendant",
    category: "Suspended dining fixture",
    summary:
      "Three concentric spun louvre rings conceal a blown opal core for soft horizontal dining illumination.",
    dimensions: "Ø 48 × 112 cm",
    output: "1,150 lm · CRI 96",
    mountNote: "Ceiling drop rod",
    defaults: {
      shade: "aluminum",
      metal: "nickel",
      warmth: "3000",
      power: true,
      dimmer: 85
    },
    camera: {
      position: [1.55, 1.25, 2.35],
      target: [0.16, 1.18, 0],
      introOffset: [0.45, 0.25, 0.75],
      minDistance: 1.35,
      maxDistance: 4.8,
      maxPolarAngle: Math.PI * 0.56
    },
    plinthRadius: 0.52
  },
  {
    id: "canto-desk",
    name: "Canto Desk",
    category: "Articulated task lamp",
    summary:
      "Twin parallel pantograph arms with machined pivot knuckles position an asymmetric cowl head.",
    dimensions: "46 × 18 × 52 cm",
    output: "540 lm · CRI 97",
    mountNote: "Weighted chamfered desk base",
    defaults: {
      shade: "aluminum",
      metal: "brass",
      warmth: "4000",
      power: true,
      dimmer: 80
    },
    camera: {
      position: [1.45, 0.92, 1.9],
      target: [0.16, 0.5, 0],
      introOffset: [0.45, 0.3, 0.7],
      minDistance: 1.1,
      maxDistance: 4.2,
      maxPolarAngle: Math.PI * 0.48
    },
    plinthRadius: 0.48
  },
  {
    id: "halo-sconce",
    name: "Halo Sconce",
    category: "Architectural wall sconce",
    summary:
      "Concave reflector dish shields a warm capsule diffuser to project a measured halo across dark plaster.",
    dimensions: "Ø 34 × 14 cm",
    output: "480 lm · CRI 95",
    mountNote: "Mounted to rear plaster wall",
    defaults: {
      shade: "opal",
      metal: "brass",
      warmth: "2700",
      power: true,
      dimmer: 90
    },
    camera: {
      position: [1.32, 1.38, 1.58],
      target: [0.18, 1.24, -1.32],
      introOffset: [0.35, 0.2, 0.65],
      minDistance: 1.0,
      maxDistance: 4.0,
      maxPolarAngle: Math.PI * 0.52
    },
    plinthRadius: 0.42
  }
];

export function getLampById(id: LampId): LampSpec {
  return LAMPS.find((lamp) => lamp.id === id) ?? LAMPS[0];
}

export function getShadeFinish(id: ShadeFinishId): ShadeFinishMeta {
  return SHADE_FINISHES.find((s) => s.id === id) ?? SHADE_FINISHES[0];
}

export function getMetalFinish(id: MetalFinishId): MetalFinishMeta {
  return METAL_FINISHES.find((m) => m.id === id) ?? METAL_FINISHES[0];
}

export function getWarmthPreset(id: WarmthId): WarmthMeta {
  return WARMTH_PRESETS.find((w) => w.id === id) ?? WARMTH_PRESETS[0];
}
