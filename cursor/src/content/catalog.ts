export type Vec3 = [number, number, number]

export type LampId = 'vela' | 'keel' | 'wick' | 'quay' | 'moth'
export type ShadeId = 'linen' | 'bone' | 'smoke'
export type MetalId = 'brass' | 'steel' | 'copper'
export type WarmthId = 'warm' | 'even' | 'day'

export type Lamp = {
  id: LampId
  name: string
  kind: string
  summary: string
  specs: { label: string; value: string }[]
  camera: { position: Vec3; target: Vec3 }
  bulb: Vec3
}

export const LAMPS: Lamp[] = [
  {
    id: 'vela',
    name: 'Vela',
    kind: 'Floor lamp',
    summary: 'A tall linen shade for the corner of a room. The stem stays thin so the glow reads as a column.',
    specs: [
      { label: 'Height', value: '146 cm' },
      { label: 'Shade', value: '38 cm' },
    ],
    camera: { position: [1.15, 1.25, 2.35], target: [0, 0.78, 0] },
    bulb: [0, 1.02, 0],
  },
  {
    id: 'keel',
    name: 'Keel',
    kind: 'Table lamp',
    summary: 'A low bowl for a table. The shade hides the bulb and throws light up and down.',
    specs: [
      { label: 'Height', value: '32 cm' },
      { label: 'Shade', value: '46 cm' },
    ],
    camera: { position: [0.72, 0.48, 1.05], target: [0, 0.16, 0] },
    bulb: [0, 0.2, 0],
  },
  {
    id: 'wick',
    name: 'Wick',
    kind: 'Desk lamp',
    summary: 'A glass globe on a tripod. There is no cloth shade. The glass is the shade.',
    specs: [
      { label: 'Height', value: '41 cm' },
      { label: 'Globe', value: '14 cm' },
    ],
    camera: { position: [0.7, 0.46, 0.98], target: [0, 0.22, 0] },
    bulb: [0, 0.36, 0],
  },
  {
    id: 'quay',
    name: 'Quay',
    kind: 'Lantern',
    summary: 'A small lantern for a hall. Frosted glass, a rigid frame, and a handle you can see.',
    specs: [
      { label: 'Height', value: '28 cm' },
      { label: 'Width', value: '16 cm' },
    ],
    camera: { position: [0.58, 0.4, 0.86], target: [0, 0.16, 0] },
    bulb: [0, 0.16, 0],
  },
  {
    id: 'moth',
    name: 'Moth',
    kind: 'Pendant',
    summary: 'A wide paper disc hung from a display arm. Light leaves from the open underside.',
    specs: [
      { label: 'Drop', value: '54 cm' },
      { label: 'Disc', value: '62 cm' },
    ],
    camera: { position: [1.2, 1.15, 1.9], target: [0, 0.72, 0] },
    bulb: [0, 0.66, 0],
  },
]

export const SHADES: Record<
  ShadeId,
  { label: string; color: string; roughness: number; glow: number; glass: string }
> = {
  linen: { label: 'Linen', color: '#e4d2b0', roughness: 0.82, glow: 0.42, glass: '#f0e2c8' },
  bone: { label: 'Bone', color: '#f3efe6', roughness: 0.72, glow: 0.5, glass: '#f7f6f2' },
  smoke: { label: 'Smoke', color: '#6a706c', roughness: 0.58, glow: 0.16, glass: '#9aa19c' },
}

export const METALS: Record<MetalId, { label: string; color: string; roughness: number }> = {
  brass: { label: 'Brass', color: '#a68445', roughness: 0.34 },
  steel: { label: 'Steel', color: '#a7adb0', roughness: 0.22 },
  copper: { label: 'Copper', color: '#a15d3e', roughness: 0.36 },
}

export const WARMS: Record<WarmthId, { label: string; color: string; emissive: string }> = {
  warm: { label: 'Warm', color: '#ffb15e', emissive: '#ff9a3c' },
  even: { label: 'Even', color: '#ffd0a0', emissive: '#ffc48a' },
  day: { label: 'Day', color: '#fff1d6', emissive: '#ffe6c2' },
}

export const SHADE_IDS = Object.keys(SHADES) as ShadeId[]
export const METAL_IDS = Object.keys(METALS) as MetalId[]
export const WARMTH_IDS = Object.keys(WARMS) as WarmthId[]

const LAMP_IDS = new Set<string>(LAMPS.map((lamp) => lamp.id))

export function isLampId(value: string | null): value is LampId {
  return value !== null && LAMP_IDS.has(value)
}

export function isShadeId(value: string | null): value is ShadeId {
  return value !== null && value in SHADES
}

export function isMetalId(value: string | null): value is MetalId {
  return value !== null && value in METALS
}

export function isWarmthId(value: string | null): value is WarmthId {
  return value !== null && value in WARMS
}

export function lampById(id: LampId): Lamp {
  const lamp = LAMPS.find((item) => item.id === id)
  if (!lamp) throw new Error(`Unknown lamp ${id}`)
  return lamp
}
