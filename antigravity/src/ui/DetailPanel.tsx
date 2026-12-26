import {
  METAL_FINISHES,
  SHADE_FINISHES,
  WARMTH_PRESETS,
  getMetalFinish,
  getShadeFinish,
  getWarmthPreset,
  type LampOptions,
  type LampSpec,
  type MetalFinishId,
  type ShadeFinishId,
  type WarmthId
} from "../content/catalog";

interface DetailPanelProps {
  lamp: LampSpec;
  options: LampOptions;
  sheetExpanded: boolean;
  onToggleSheet: () => void;
  onSetShade: (shade: ShadeFinishId) => void;
  onSetMetal: (metal: MetalFinishId) => void;
  onSetWarmth: (warmth: WarmthId) => void;
  onSetPower: (power: boolean) => void;
  onSetDimmer: (dimmer: number) => void;
}

export function DetailPanel({
  lamp,
  options,
  sheetExpanded,
  onToggleSheet,
  onSetShade,
  onSetMetal,
  onSetWarmth,
  onSetPower,
  onSetDimmer
}: DetailPanelProps) {
  const currentShade = getShadeFinish(options.shade);
  const currentMetal = getMetalFinish(options.metal);
  const currentWarmth = getWarmthPreset(options.warmth);

  return (
    <aside
      id="lamp-details"
      className="detail-panel"
      aria-label="Selected luminaire specifications and finishes"
      data-expanded={sheetExpanded ? "true" : "false"}
    >
      <div className="detail-header">
        <div>
          <p className="detail-category">{lamp.category}</p>
          <h1 className="detail-title">{lamp.name}</h1>
        </div>
        <button
          type="button"
          className="sheet-toggle"
          aria-expanded={sheetExpanded}
          onClick={onToggleSheet}
        >
          {sheetExpanded ? "Hide finishes" : "Customize"}
        </button>
      </div>

      <div className="detail-collapsible">
        <p className="detail-summary">{lamp.summary}</p>

        <div className="spec-row">
          <div className="spec-cell">
            <span className="spec-label">Dimensions</span>
            <span className="spec-value">{lamp.dimensions}</span>
          </div>
          <div className="spec-cell">
            <span className="spec-label">Output</span>
            <span className="spec-value">{lamp.output}</span>
          </div>
        </div>

        <div className="control-stack">
          {/* Shade finish */}
          <div className="control-group" role="group" aria-label="Shade material">
            <div className="control-head">
              <span className="control-label">Shade</span>
              <span className="control-current">{currentShade.label}</span>
            </div>
            <div className="option-grid">
              {SHADE_FINISHES.map((shade) => (
                <button
                  key={shade.id}
                  type="button"
                  className="chip-btn"
                  aria-pressed={options.shade === shade.id}
                  onClick={() => onSetShade(shade.id)}
                >
                  <span
                    className="swatch"
                    style={{ backgroundColor: shade.swatch }}
                    aria-hidden="true"
                  />
                  <span className="chip-label">
                    {shade.id === "opal"
                      ? "Opal"
                      : shade.id === "aluminum"
                        ? "Aluminum"
                        : "Bronze"}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Metal finish */}
          <div className="control-group" role="group" aria-label="Metal frame finish">
            <div className="control-head">
              <span className="control-label">Metal</span>
              <span className="control-current">{currentMetal.label}</span>
            </div>
            <div className="option-grid">
              {METAL_FINISHES.map((metal) => (
                <button
                  key={metal.id}
                  type="button"
                  className="chip-btn"
                  aria-pressed={options.metal === metal.id}
                  onClick={() => onSetMetal(metal.id)}
                >
                  <span
                    className="swatch"
                    style={{ backgroundColor: metal.swatch }}
                    aria-hidden="true"
                  />
                  <span className="chip-label">
                    {metal.id === "brass"
                      ? "Brass"
                      : metal.id === "steel"
                        ? "Steel"
                        : "Nickel"}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Kelvin warmth */}
          <div className="control-group" role="group" aria-label="Light warmth">
            <div className="control-head">
              <span className="control-label">Light warmth</span>
              <span className="control-current">{currentWarmth.label}</span>
            </div>
            <div className="option-grid">
              {WARMTH_PRESETS.map((warmth) => (
                <button
                  key={warmth.id}
                  type="button"
                  className="chip-btn"
                  aria-pressed={options.warmth === warmth.id}
                  onClick={() => onSetWarmth(warmth.id)}
                >
                  <span
                    className="swatch"
                    style={{ backgroundColor: warmth.swatch }}
                    aria-hidden="true"
                  />
                  <span className="chip-label">{warmth.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Power & dimmer */}
          <div className="control-group">
            <div className="control-head">
              <label htmlFor="dimmer-range" className="control-label">
                Output dimmer
              </label>
              <span className="control-current">
                {options.power ? `${options.dimmer}%` : "Off"}
              </span>
            </div>
            <div className="dimmer-row">
              <button
                type="button"
                className="power-btn"
                aria-pressed={options.power}
                onClick={() => onSetPower(!options.power)}
              >
                {options.power ? "On" : "Off"}
              </button>
              <input
                id="dimmer-range"
                type="range"
                className="dimmer-slider"
                min={15}
                max={100}
                step={5}
                value={options.dimmer}
                aria-label="Dimmer output percentage"
                onChange={(e) => onSetDimmer(Number(e.target.value))}
              />
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}
