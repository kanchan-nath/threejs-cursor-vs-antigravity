import { useEffect, useRef } from 'react'
import {
  LAMPS,
  METALS,
  METAL_IDS,
  SHADES,
  SHADE_IDS,
  WARMS,
  WARMTH_IDS,
  lampById,
  type LampId,
  type MetalId,
  type ShadeId,
  type WarmthId,
} from '../content/catalog'
import type { ShowroomState } from '../app/state'

type Props = {
  state: ShowroomState
  onLamp: (id: LampId) => void
  onShade: (id: ShadeId) => void
  onMetal: (id: MetalId) => void
  onWarmth: (id: WarmthId) => void
  onReset: () => void
}

export function Showroom({ state, onLamp, onShade, onMetal, onWarmth, onReset }: Props) {
  const lamp = lampById(state.lamp)
  const fromKeyboard = useRef(false)
  const index = LAMPS.findIndex((item) => item.id === state.lamp)

  useEffect(() => {
    if (!fromKeyboard.current) return
    fromKeyboard.current = false
    document.getElementById(`lamp-${state.lamp}`)?.focus()
  }, [state.lamp])

  function step(direction: 1 | -1, keyboard: boolean) {
    const next = LAMPS[(index + direction + LAMPS.length) % LAMPS.length]
    if (keyboard) fromKeyboard.current = true
    onLamp(next.id)
  }

  function onListKeyDown(event: React.KeyboardEvent) {
    if (event.key === 'ArrowDown' || event.key === 'ArrowRight') {
      event.preventDefault()
      step(1, true)
    } else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') {
      event.preventDefault()
      step(-1, true)
    } else if (event.key === 'Home') {
      event.preventDefault()
      fromKeyboard.current = true
      onLamp(LAMPS[0].id)
    } else if (event.key === 'End') {
      event.preventDefault()
      fromKeyboard.current = true
      onLamp(LAMPS[LAMPS.length - 1].id)
    }
  }

  return (
    <div className="chrome">
      <p className="mark" translate="no">
        Atelier Vela
      </p>
      <div className="view-controls">
        <button type="button" className="view-button" onClick={() => step(-1, false)}>
          Previous lamp
        </button>
        <button type="button" className="view-button" onClick={() => step(1, false)}>
          Next lamp
        </button>
        <button type="button" className="view-button" onClick={onReset}>
          Reset view
        </button>
      </div>

      <div
        className="lamp-list"
        role="listbox"
        aria-label="Lamps"
        aria-activedescendant={`lamp-${state.lamp}`}
        onKeyDown={onListKeyDown}
      >
        {LAMPS.map((item) => {
          const selected = item.id === state.lamp
          return (
            <button
              key={item.id}
              id={`lamp-${item.id}`}
              type="button"
              role="option"
              aria-selected={selected}
              tabIndex={selected ? 0 : -1}
              className="lamp-option"
              onClick={() => onLamp(item.id)}
            >
              <span className="lamp-option-name">{item.name}</span>
              <span className="lamp-option-kind">{item.kind}</span>
            </button>
          )
        })}
      </div>

      <section className="sheet" id="details" aria-labelledby="lamp-name">
        <p className="sheet-kind">{lamp.kind}</p>
        <h1 id="lamp-name">{lamp.name}</h1>
        <p className="summary">{lamp.summary}</p>
        <p className="visually-hidden" aria-live="polite">
          {lamp.name}, {lamp.kind}
        </p>

        <ChoiceGroup
          id="shade"
          label="Shade"
          value={state.shade}
          options={SHADE_IDS.map((id) => ({ id, label: SHADES[id].label }))}
          onChange={onShade}
        />
        <ChoiceGroup
          id="metal"
          label="Metal"
          value={state.metal}
          options={METAL_IDS.map((id) => ({ id, label: METALS[id].label }))}
          onChange={onMetal}
        />
        <ChoiceGroup
          id="light"
          label="Light"
          value={state.warmth}
          options={WARMTH_IDS.map((id) => ({ id, label: WARMS[id].label }))}
          onChange={onWarmth}
        />

        <dl className="specs">
          {lamp.specs.map((spec) => (
            <div key={spec.label}>
              <dt>{spec.label}</dt>
              <dd>{spec.value}</dd>
            </div>
          ))}
        </dl>
      </section>
    </div>
  )
}

function ChoiceGroup<T extends string>({
  id,
  label,
  value,
  options,
  onChange,
}: {
  id: string
  label: string
  value: T
  options: { id: T; label: string }[]
  onChange: (id: T) => void
}) {
  const labelId = `${id}-label`
  return (
    <div className="choices" role="group" aria-labelledby={labelId}>
      <p id={labelId} className="choice-label">
        {label}
      </p>
      <div className="choice-row">
        {options.map((option) => (
          <button
            key={option.id}
            type="button"
            className="choice"
            aria-pressed={option.id === value}
            onClick={() => onChange(option.id)}
          >
            {option.label}
          </button>
        ))}
      </div>
    </div>
  )
}
