import { useEffect, useState } from 'react'
import {
  isLampId,
  isMetalId,
  isShadeId,
  isWarmthId,
  lampById,
  type LampId,
  type MetalId,
  type ShadeId,
  type WarmthId,
} from '../content/catalog'

export type ShowroomState = {
  lamp: LampId
  shade: ShadeId
  metal: MetalId
  warmth: WarmthId
  reset: number
}

function readFromUrl(): Pick<ShowroomState, 'lamp' | 'shade' | 'metal' | 'warmth'> {
  const params = new URLSearchParams(window.location.search)
  const lamp = params.get('lamp')
  const shade = params.get('shade')
  const metal = params.get('metal')
  const light = params.get('light')
  return {
    lamp: isLampId(lamp) ? lamp : 'vela',
    shade: isShadeId(shade) ? shade : 'linen',
    metal: isMetalId(metal) ? metal : 'brass',
    warmth: isWarmthId(light) ? light : 'warm',
  }
}

export function useShowroom() {
  const [state, setState] = useState<ShowroomState>(() => ({ ...readFromUrl(), reset: 0 }))

  useEffect(() => {
    const params = new URLSearchParams()
    params.set('lamp', state.lamp)
    params.set('shade', state.shade)
    params.set('metal', state.metal)
    params.set('light', state.warmth)
    const next = `?${params.toString()}`
    if (next !== window.location.search) {
      window.history.replaceState(null, '', next)
    }
    document.title = `${lampById(state.lamp).name} — Atelier Vela`
  }, [state.lamp, state.shade, state.metal, state.warmth])

  useEffect(() => {
    const onPop = () => {
      setState((current) => ({ ...readFromUrl(), reset: current.reset }))
    }
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])

  return {
    state,
    setLamp: (lamp: LampId) => setState((current) => ({ ...current, lamp })),
    setShade: (shade: ShadeId) => setState((current) => ({ ...current, shade })),
    setMetal: (metal: MetalId) => setState((current) => ({ ...current, metal })),
    setWarmth: (warmth: WarmthId) => setState((current) => ({ ...current, warmth })),
    resetView: () => setState((current) => ({ ...current, reset: current.reset + 1 })),
  }
}
