import { useShowroom } from './state'
import { Stage } from '../stage/Stage'
import { Showroom } from '../ui/Showroom'

export function App() {
  const showroom = useShowroom()

  return (
    <>
      <a className="skip" href="#details">
        Skip to lamp details
      </a>
      <main>
        <Stage
          lamp={showroom.state.lamp}
          shade={showroom.state.shade}
          metal={showroom.state.metal}
          warmth={showroom.state.warmth}
          reset={showroom.state.reset}
        />
        <Showroom
          state={showroom.state}
          onLamp={showroom.setLamp}
          onShade={showroom.setShade}
          onMetal={showroom.setMetal}
          onWarmth={showroom.setWarmth}
          onReset={showroom.resetView}
        />
      </main>
    </>
  )
}
