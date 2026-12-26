import { type ComponentRef, useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { ContactShadows, Environment, Lightformer, OrbitControls } from '@react-three/drei'
import * as THREE from 'three'
import {
  METALS,
  SHADES,
  WARMS,
  lampById,
  type LampId,
  type MetalId,
  type ShadeId,
  type Vec3,
  type WarmthId,
} from '../content/catalog'

type Finish = { shade: ShadeId; metal: MetalId; warmth: WarmthId }

function Cloth({ shade, warmth }: { shade: ShadeId; warmth: WarmthId }) {
  const cloth = SHADES[shade]
  const light = WARMS[warmth]
  return (
    <meshStandardMaterial
      color={cloth.color}
      roughness={cloth.roughness}
      metalness={0}
      emissive={light.emissive}
      emissiveIntensity={cloth.glow}
      side={THREE.DoubleSide}
    />
  )
}

function Metal({ metal }: { metal: MetalId }) {
  const finish = METALS[metal]
  return <meshStandardMaterial color={finish.color} metalness={1} roughness={finish.roughness} />
}

function Glass({ shade }: { shade: ShadeId }) {
  return (
    <meshPhysicalMaterial
      color={SHADES[shade].glass}
      roughness={0.14}
      metalness={0}
      transmission={0.88}
      thickness={0.22}
      ior={1.5}
      transparent
    />
  )
}

function Strut({
  start,
  end,
  radius,
  children,
}: {
  start: Vec3
  end: Vec3
  radius: number
  children: React.ReactNode
}) {
  const layout = useMemo(() => {
    const a = new THREE.Vector3(...start)
    const b = new THREE.Vector3(...end)
    const dir = new THREE.Vector3().subVectors(b, a)
    const length = Math.max(dir.length(), 0.0001)
    const position = new THREE.Vector3().addVectors(a, b).multiplyScalar(0.5)
    const quaternion = new THREE.Quaternion().setFromUnitVectors(
      new THREE.Vector3(0, 1, 0),
      dir.normalize(),
    )
    return { length, position, quaternion }
  }, [start, end])

  return (
    <mesh position={layout.position} quaternion={layout.quaternion}>
      <cylinderGeometry args={[radius, radius, layout.length, 16]} />
      {children}
    </mesh>
  )
}

function Bulb({ position, warmth }: { position: Vec3; warmth: WarmthId }) {
  return (
    <mesh position={position}>
      <sphereGeometry args={[0.018, 16, 16]} />
      <meshBasicMaterial color={WARMS[warmth].color} />
    </mesh>
  )
}

const VELA_SHADE = [
  new THREE.Vector2(0.07, 0.82),
  new THREE.Vector2(0.14, 0.9),
  new THREE.Vector2(0.2, 1.2),
  new THREE.Vector2(0.16, 1.4),
  new THREE.Vector2(0.08, 1.46),
]

const KEEL_BOWL = [
  new THREE.Vector2(0.045, 0.07),
  new THREE.Vector2(0.12, 0.1),
  new THREE.Vector2(0.24, 0.16),
  new THREE.Vector2(0.28, 0.22),
  new THREE.Vector2(0.22, 0.27),
  new THREE.Vector2(0.12, 0.3),
]

const MOTH_DISC = [
  new THREE.Vector2(0.02, 0.01),
  new THREE.Vector2(0.12, 0.02),
  new THREE.Vector2(0.28, 0.028),
  new THREE.Vector2(0.34, 0.018),
  new THREE.Vector2(0.36, 0.004),
]

const WICK_LEGS: [Vec3, Vec3][] = [
  [
    [0.16, 0, 0.05],
    [0, 0.3, 0],
  ],
  [
    [-0.1, 0, 0.14],
    [0, 0.3, 0],
  ],
  [
    [-0.08, 0, -0.15],
    [0, 0.3, 0],
  ],
]

const QUAY_POSTS: Vec3[] = [
  [0.07, 0.17, 0.07],
  [-0.07, 0.17, 0.07],
  [0.07, 0.17, -0.07],
  [-0.07, 0.17, -0.07],
]

function Vela({ shade, metal, warmth }: Finish) {
  return (
    <group>
      <mesh position={[0, 0.012, 0]}>
        <cylinderGeometry args={[0.11, 0.12, 0.024, 32]} />
        <Metal metal={metal} />
      </mesh>
      <mesh position={[0, 0.4, 0]}>
        <cylinderGeometry args={[0.011, 0.013, 0.76, 16]} />
        <Metal metal={metal} />
      </mesh>
      <mesh position={[0, 0.78, 0]}>
        <cylinderGeometry args={[0.04, 0.04, 0.02, 24]} />
        <Metal metal={metal} />
      </mesh>
      <mesh>
        <latheGeometry args={[VELA_SHADE, 48]} />
        <Cloth shade={shade} warmth={warmth} />
      </mesh>
      <mesh position={[0, 1.48, 0]}>
        <sphereGeometry args={[0.018, 16, 16]} />
        <Metal metal={metal} />
      </mesh>
      <Bulb position={[0, 1.02, 0]} warmth={warmth} />
    </group>
  )
}

function Keel({ shade, metal, warmth }: Finish) {
  return (
    <group>
      <mesh position={[0, 0.02, 0]}>
        <cylinderGeometry args={[0.09, 0.1, 0.04, 32]} />
        <Metal metal={metal} />
      </mesh>
      <mesh position={[0, 0.055, 0]}>
        <cylinderGeometry args={[0.028, 0.04, 0.04, 20]} />
        <Metal metal={metal} />
      </mesh>
      <mesh>
        <latheGeometry args={[KEEL_BOWL, 48]} />
        <Cloth shade={shade} warmth={warmth} />
      </mesh>
      <Bulb position={[0, 0.18, 0]} warmth={warmth} />
    </group>
  )
}

function Wick({ shade, metal, warmth }: Finish) {
  return (
    <group>
      {WICK_LEGS.map(([start, end]) => (
        <Strut key={start.join()} start={start} end={end} radius={0.007}>
          <Metal metal={metal} />
        </Strut>
      ))}
      <mesh position={[0, 0.3, 0]}>
        <sphereGeometry args={[0.028, 20, 20]} />
        <Metal metal={metal} />
      </mesh>
      <mesh position={[0, 0.4, 0]}>
        <sphereGeometry args={[0.1, 48, 32]} />
        <Glass shade={shade} />
      </mesh>
      <Bulb position={[0, 0.4, 0]} warmth={warmth} />
    </group>
  )
}

function Quay({ shade, metal, warmth }: Finish) {
  return (
    <group>
      {QUAY_POSTS.map((position) => (
        <mesh key={position.join()} position={position}>
          <cylinderGeometry args={[0.007, 0.007, 0.32, 12]} />
          <Metal metal={metal} />
        </mesh>
      ))}
      <mesh position={[0, 0.02, 0]}>
        <boxGeometry args={[0.16, 0.016, 0.16]} />
        <Metal metal={metal} />
      </mesh>
      <mesh position={[0, 0.33, 0]}>
        <boxGeometry args={[0.16, 0.016, 0.16]} />
        <Metal metal={metal} />
      </mesh>
      <mesh position={[0, 0.17, 0]}>
        <boxGeometry args={[0.1, 0.2, 0.1]} />
        <Glass shade={shade} />
      </mesh>
      <Strut start={[-0.04, 0.33, 0]} end={[0, 0.4, 0]} radius={0.006}>
        <Metal metal={metal} />
      </Strut>
      <Strut start={[0.04, 0.33, 0]} end={[0, 0.4, 0]} radius={0.006}>
        <Metal metal={metal} />
      </Strut>
      <Bulb position={[0, 0.17, 0]} warmth={warmth} />
    </group>
  )
}

function Moth({ shade, metal, warmth }: Finish) {
  return (
    <group>
      <mesh position={[-0.42, 0.58, 0]}>
        <cylinderGeometry args={[0.012, 0.014, 1.16, 16]} />
        <Metal metal={metal} />
      </mesh>
      <mesh position={[-0.42, 0.02, 0]}>
        <cylinderGeometry args={[0.08, 0.09, 0.03, 24]} />
        <Metal metal={metal} />
      </mesh>
      <Strut start={[-0.42, 1.16, 0]} end={[0, 1.16, 0]} radius={0.008}>
        <Metal metal={metal} />
      </Strut>
      <Strut start={[0, 1.16, 0]} end={[0, 0.78, 0]} radius={0.004}>
        <Metal metal={metal} />
      </Strut>
      <mesh position={[0, 0.74, 0]}>
        <latheGeometry args={[MOTH_DISC, 64]} />
        <Cloth shade={shade} warmth={warmth} />
      </mesh>
      <Bulb position={[0, 0.68, 0]} warmth={warmth} />
    </group>
  )
}

export function LampModel({ id, shade, metal, warmth }: Finish & { id: LampId }) {
  const finish = { shade, metal, warmth }
  const bulb = lampById(id).bulb
  return (
    <group key={id}>
      {id === 'vela' && <Vela {...finish} />}
      {id === 'keel' && <Keel {...finish} />}
      {id === 'wick' && <Wick {...finish} />}
      {id === 'quay' && <Quay {...finish} />}
      {id === 'moth' && <Moth {...finish} />}
      <pointLight
        position={bulb}
        color={WARMS[warmth].color}
        intensity={28}
        distance={4.5}
        decay={2}
      />
    </group>
  )
}

export function Room() {
  return (
    <>
      <color attach="background" args={['#24302b']} />
      <mesh position={[0, 1.55, 0]}>
        <cylinderGeometry args={[4.2, 4.2, 3.1, 64, 1, true]} />
        <meshStandardMaterial color="#31403a" side={THREE.BackSide} roughness={1} />
      </mesh>
      <mesh rotation-x={Math.PI / 2} position={[0, 3.1, 0]}>
        <circleGeometry args={[4.2, 48]} />
        <meshStandardMaterial color="#2a3832" side={THREE.BackSide} roughness={1} />
      </mesh>
      <mesh rotation-x={-Math.PI / 2} position={[0, 0, 0]}>
        <circleGeometry args={[4.2, 64]} />
        <meshStandardMaterial color="#241f1b" roughness={0.96} />
      </mesh>
      <mesh rotation-x={-Math.PI / 2} position={[0, 0.004, 0]}>
        <circleGeometry args={[0.78, 48]} />
        <meshStandardMaterial color="#3a3129" roughness={0.9} />
      </mesh>
    </>
  )
}

export function StudioEnv() {
  return (
    <Environment frames={1} resolution={256}>
      <Lightformer intensity={4} position={[2.2, 3.2, 1.6]} scale={[3, 2, 1]} color="#fff4e4" />
      <Lightformer intensity={1.4} position={[-3, 2, -1]} scale={[3, 2, 1]} color="#c5d0c8" />
      <Lightformer intensity={0.8} position={[0, 3.4, -2]} scale={[5, 0.6, 1]} color="#ffffff" />
    </Environment>
  )
}

export function GroundShadow({ quality }: { quality: 'high' | 'low' }) {
  return (
    <ContactShadows
      position={[0, 0.001, 0]}
      opacity={0.45}
      scale={8}
      blur={2.4}
      far={2.4}
      resolution={quality === 'low' ? 256 : 512}
      color="#0e1210"
    />
  )
}

export function CameraRig({
  lamp,
  reset,
  reduced,
}: {
  lamp: LampId
  reset: number
  reduced: boolean
}) {
  const controls = useRef<ComponentRef<typeof OrbitControls>>(null)
  const animating = useRef(false)
  const introPending = useRef(true)
  const applied = useRef('')
  const goalPos = useRef(new THREE.Vector3())
  const goalTarget = useRef(new THREE.Vector3())
  const size = useThree((state) => state.size)

  const preset = lampById(lamp).camera
  const biasX = size.width >= 900 ? 0.36 : 0
  const biasY = size.width < 800 ? 0.1 : 0
  const signature = `${lamp}|${reset}|${biasX}|${biasY}|${reduced}`

  useFrame((state, delta) => {
    const orbit = controls.current
    if (!orbit) return

    if (applied.current !== signature) {
      applied.current = signature
      goalPos.current.set(...preset.position)
      goalTarget.current.set(preset.target[0] + biasX, preset.target[1] + biasY, preset.target[2])
      if (reduced) {
        state.camera.position.copy(goalPos.current)
        orbit.target.copy(goalTarget.current)
        animating.current = false
        introPending.current = false
      } else {
        if (introPending.current) {
          const pullback = goalPos.current.clone().sub(goalTarget.current)
          const distance = pullback.length() || 1
          state.camera.position.copy(goalPos.current).addScaledVector(pullback.normalize(), distance * 0.28)
          introPending.current = false
        }
        animating.current = true
      }
    }

    if (!animating.current) return
    const blend = 1 - Math.pow(0.02, delta)
    state.camera.position.lerp(goalPos.current, blend)
    orbit.target.lerp(goalTarget.current, blend)
    if (state.camera.position.distanceTo(goalPos.current) < 0.01) {
      state.camera.position.copy(goalPos.current)
      orbit.target.copy(goalTarget.current)
      animating.current = false
    }
  })

  return (
    <OrbitControls
      ref={controls}
      makeDefault
      enablePan={false}
      minPolarAngle={0.45}
      maxPolarAngle={Math.PI / 2.08}
      minDistance={0.45}
      maxDistance={4.8}
      onStart={() => {
        animating.current = false
      }}
    />
  )
}
