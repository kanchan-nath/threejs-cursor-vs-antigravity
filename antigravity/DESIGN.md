# Atelier — Design Pass

## 1. Subject, Audience, and Primary Job

- **Brand:** Atelier, an independent architectural lighting studio crafting small-batch luminaires in machined brass, blackened steel, raw nickel, and hand-blown glass.
- **Audience:** Interior architects, industrial designers, and collectors evaluating silhouette, material interplay, and light falloff before specifying a fixture.
- **One Job:** Present one sculpted lamp inside a dark architectural plaster room where the visitor can orbit freely, switch pieces, and tune shade, metal, Kelvin warmth, and dimmer level with zero visual clutter.

## 2. Color Tokens (Dark Architectural Plaster)

| Token | Value | Role |
| --- | --- | --- |
| `--color-room` | `#15171A` | Canvas background, atmospheric fog, base page ground |
| `--color-plinth` | `#1F2227` | Architectural floor slab and rear plaster wall |
| `--color-panel` | `rgba(22, 24, 28, 0.80)` | Frosted floating panels (`blur(20px) saturate(140%)`; solid `#16181C` if reduced transparency) |
| `--color-ink` | `#ECEAE4` | Warm alabaster primary text and active icons |
| `--color-ink-muted` | `#9A9891` | Secondary dimensions, spec labels, and subtle captions |
| `--color-accent` | `#D8A86E` | 2700 K warm brass indicator, active state, focus ring |
| `--color-border` | `rgba(236, 234, 228, 0.14)` | Hairline architectural panel and control borders |
| `--color-danger` | `#E07A68` | WebGL recovery notice and error emphasis |

## 3. Typography & Scale

- **Display / Titles:** `Cormorant Garamond`, Georgia, serif (`500`, `600`) — sculptural editorial character matching physical craft.
- **UI / Specs:** `Plus Jakarta Sans`, system-ui, sans-serif (`400`, `500`, `600`) with `font-variant-numeric: tabular-nums` on dimensions, Kelvin values, and dimmer percentages.
- **Scale:**
  - Brand mark: `1.375rem` (22px), tracking `-0.015em`
  - Lamp title (`<h1>`): `clamp(1.625rem, 2.1vw, 2.125rem)`, line-height `1.06`, tracking `-0.02em`
  - Piece summary: `0.9375rem` (15px), line-height `1.5`, max-width `36ch`
  - Control labels & spec values: `0.8125rem` (13px), sentence case (no all-caps eyebrow clutter, no trailing arrows)

## 4. Layout (Desktop & Mobile)

### Desktop (`>= 768px`)

```text
+-----------------------------------------------------------------------+
|  Atelier                                  Reset view   Prev    Next   |
|                                                                       |
|                                                                       |
|                            3D STAGE                                   |
|                    (optical center slightly                           |
|                     offset from right panel)                          |
|                                                                       |
|  Solis Table                                                          |
|  Arca Floor                            +---------------------------+  |
|  Vesper Pendant                        | Solis Table               |  |
|  Canto Desk                            | One-sentence description. |  |
|  Halo Sconce                           | Dimensions · Output       |  |
|                                        | Shade / Metal / Warmth    |  |
|                                        | Power + Dimmer slider     |  |
|                                        +---------------------------+  |
+-----------------------------------------------------------------------+
```

### Narrow Screens (`< 768px`)

- Top bar keeps `Atelier`, `Reset view`, and compact `Prev` / `Next` controls.
- Horizontal scrollable lamp selector pills sit cleanly above a collapsible/compact bottom detail sheet (`overscroll-behavior: contain`) so the 3D stage preserves at least 52% of viewport height.
- Every pointer interaction (orbit/click on lamp) has full DOM button and keyboard equivalents (`Tab`, `ArrowUp`/`ArrowDown` or `ArrowLeft`/`ArrowRight` in the catalog list).

## 5. Motion & Interruptibility

- **Intro:** One gentle camera settle from slightly elevated distance into the opening lamp preset on first load (`cameraIntent: 'intro'`).
- **Response:** Press feedback (`scale(0.97)` on pointer-down), immediate state updates on controls, critically damped spring feel on UI transitions (`cubic-bezier(0.22, 1, 0.36, 1)`).
- **Camera Rig:** Critically damped frame interpolation when selecting a lamp or clicking `Reset view` (`cameraIntent: 'frame'`). Touching or wheel-zooming the canvas immediately switches `cameraIntent` to `'user'`, cancelling the automated move on that exact frame.
- **Reduced Motion (`prefers-reduced-motion: reduce`):** Disables camera travel animation (cuts directly to preset), stops subtle ambient light breath/idle motion, and reduces CSS transitions to short opacity fades.

## 6. 3D Stage & Technical Parameters

- **Stack:** Vite + React 19 + Three.js + `@react-three/fiber` + `@react-three/drei` (WebGLRenderer).
- **Camera:** Perspective `fov: 38`, `near: 0.1`, `far: 45`.
- **Tone Mapping & Color:** `ACESFilmicToneMapping`, `toneMappingExposure: 1.05`, sRGB output.
- **Shadows:** `shadows="percentage"` (`2048x2048` map on `high` tier, `1024x1024` on `low` tier).
- **Room Geometry:** Honed dark plaster floor (`y = 0`) + curved cyclorama/architectural rear plaster wall (`z = -1.65`) catching real cast shadows and wall-wash glow.
- **Reflections:** Procedural `<Environment resolution={256}>` composed of soft studio `<Lightformer>` panels (no external network HDR dependency).
- **Quality Tiers:**
  - `high`: DPR `[1, 2]`, `2048` shadow map, full environment & dual fill/beam lights.
  - `low`: DPR `[1, 1.25]`, `1024` shadow map, simplified fill, reduced motion friendly.
- **Lifecycle:** Pauses rendering when `document.hidden` is true; disposes procedural lamp geometries and materials cleanly when unmounting/switching pieces.

## 7. Five Original Lamps

1. **Solis Table** (`solis-table`) — Turned travertine-profile base, slender vertical stem, broad spun dome shade with inner glare baffle and cloth cord.
2. **Arca Floor** (`arca-floor`) — Weighted cylindrical plinth, sweeping parabolic cantilever arm, rear counterweight collar, and suspended bell diffuser.
3. **Vesper Pendant** (`vesper-pendant`) — Ceiling canopy and drop cable suspending three concentric tiered louvre rings around an opal glass core.
4. **Canto Desk** (`canto-desk`) — Chamfered circular base, articulated twin-bar pantograph arm with machined knuckles, counterweight fin, and tilted asymmetric cowl head.
5. **Halo Sconce** (`halo-sconce`) — Wall-mounted architectural sconce positioned in front of the rear plaster wall: recessed backplate, offset stem, and concave reflector dish casting a warm plaster wall halo.

## 8. Interactive Options & Ranges

- **Shade Finish:** `Opal Glass` | `Brushed Aluminum` | `Smoked Bronze`
- **Metal Frame:** `Aged Brass` | `Blackened Steel` | `Raw Nickel`
- **Light Warmth:** `2700 K` (`#FFAF66`) | `3000 K` (`#FFD09B`) | `4000 K` (`#FFF1DF`)
- **Power & Dimmer:** Power switch (`On` / `Off`) + continuous dimmer (`15%` – `100%`, step `5%`).
