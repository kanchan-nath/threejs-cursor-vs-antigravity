import { Component, useEffect, useState } from 'react'
import { Canvas, useThree } from '@react-three/fiber'
import { Suspense } from 'react'
import { lampById, type LampId, type MetalId, type ShadeId, type WarmthId } from '../content/catalog'
import { CameraRig, GroundShadow, LampModel, Room, StudioEnv } from './scene'

type StageProps = {
  lamp: LampId
  shade: ShadeId
  metal: MetalId
  warmth: WarmthId
  reset: number
}

type Quality = 'high' | 'low'

function hasWebGL() {
  try {
    const canvas = document.createElement('canvas')
    return Boolean(canvas.getContext('webgl2') || canvas.getContext('webgl'))
  } catch {
    return false
  }
}

function PauseWhenHidden() {
  const setFrameloop = useThree((state) => state.setFrameloop)
  useEffect(() => {
    const onChange = () => setFrameloop(document.hidden ? 'never' : 'always')
    document.addEventListener('visibilitychange', onChange)
    return () => document.removeEventListener('visibilitychange', onChange)
  }, [setFrameloop])
  return null
}

function ContextLost({ onLost }: { onLost: () => void }) {
  const gl = useThree((state) => state.gl)
  useEffect(() => {
    const element = gl.domElement
    const onContextLost = (event: Event) => {
      event.preventDefault()
      onLost()
    }
    element.addEventListener('webglcontextlost', onContextLost)
    return () => element.removeEventListener('webglcontextlost', onContextLost)
  }, [gl, onLost])
  return null
}

class StageBoundary extends Component<{ children: React.ReactNode }, { failed: boolean }> {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  render() {
    if (this.state.failed) {
      return (
        <p className="stage-message" role="alert">
          The 3D view failed to start. Reload the page.
        </p>
      )
    }
    return this.props.children
  }
}

export function Stage({ lamp, shade, metal, warmth, reset }: StageProps) {
  const [supported] = useState(hasWebGL)
  const [lost, setLost] = useState(false)
  const [quality, setQuality] = useState<Quality>('high')
  const [reduced, setReduced] = useState(false)
  const preset = lampById(lamp).camera

  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const memory = (navigator as Navigator & { deviceMemory?: number }).deviceMemory
    const cores = navigator.hardwareConcurrency ?? 8
    setReduced(motion.matches)
    setQuality((memory !== undefined && memory <= 4) || cores <= 4 ? 'low' : 'high')
    const onMotion = () => setReduced(motion.matches)
    motion.addEventListener('change', onMotion)
    return () => motion.removeEventListener('change', onMotion)
  }, [])

  return (
    <div className="stage">
      {!supported || lost ? (
        <p className="stage-message" role="alert">
          {lost
            ? 'The 3D view stopped. Reload the page to bring it back.'
            : 'This browser cannot show the 3D view. Open the page in a current version of Chrome, Firefox, or Safari.'}
        </p>
      ) : (
        <StageBoundary>
          <Canvas
            aria-hidden
            shadows={false}
            dpr={quality === 'low' ? [1, 1] : [1, 1.5]}
            camera={{ position: preset.position, fov: 30, near: 0.08, far: 20 }}
            gl={{ antialias: true, alpha: false, powerPreference: 'high-performance' }}
          >
            <hemisphereLight color="#d7e0d8" groundColor="#2a241e" intensity={0.42} />
            <directionalLight position={[3.2, 5.4, 2.2]} intensity={1.25} color="#f6f1e6" />
            <Room />
            <LampModel id={lamp} shade={shade} metal={metal} warmth={warmth} />
            <GroundShadow quality={quality} />
            <Suspense fallback={null}>
              <StudioEnv />
            </Suspense>
            <CameraRig lamp={lamp} reset={reset} reduced={reduced} />
            <PauseWhenHidden />
            <ContextLost onLost={() => setLost(true)} />
          </Canvas>
        </StageBoundary>
      )}
    </div>
  )
}
