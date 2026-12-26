# Three.js + React Three Fiber: Cursor vs Google Antigravity

A side-by-side comparison of building the **Atelier** interactive 3D lighting showroom from the same architectural plan (`PLAN.md`) in **Cursor** (`cursor/`) versus **Google Antigravity** (`antigravity/`).

## Live Deployments (Render Static Sites)

| Version | Studio Name | Live URL | Source Folder |
| --- | --- | --- | --- |
| **Cursor** | Atelier Vela | [atelier-vela-cursor.onrender.com](https://atelier-vela-cursor.onrender.com) | [`cursor/`](./cursor/) |
| **Google Antigravity** | Atelier | [atelier-antigravity.onrender.com](https://atelier-antigravity.onrender.com) | [`antigravity/`](./antigravity/) |

---

## Side-by-Side Comparison

| Dimension | Cursor (`cursor/`) | Google Antigravity (`antigravity/`) |
| --- | --- | --- |
| **Studio & Lamps** | **Atelier Vela** — *Vela, Keel, Wick, Quay, Moth* | **Atelier** — *Solis Table, Arca Floor, Vesper Pendant, Canto Desk, Halo Sconce* |
| **Visual Direction** | Deep forest plaster (`#1a2420` / `#31403a`) with solid warm paper card (`#e5dfd4`) | Dark slate plaster (`#15171A` / `#1F2227`) with frosted glass panels (`blur(20px)`) & brass accent (`#D8A86E`) |
| **Typography** | `Bodoni Moda` + `Outfit` | `Cormorant Garamond` + `Plus Jakarta Sans` |
| **3D Geometry** | Compact single-file `stage/scene.tsx` with clean faceted `LatheGeometry` | Modular `scene/lamps/*` with `SplineCurve` lathe profiles, `CatmullRomCurve3` `TubeGeometry` arms/cords, procedural `Lightformer` `<Environment>` |
| **Controls** | Shade (`Linen` / `Bone` / `Smoke`), Metal (`Brass` / `Steel` / `Copper`), Light (`Warm` / `Even` / `Day`) | Shade (`Opal` / `Aluminum` / `Bronze`), Metal (`Brass` / `Steel` / `Nickel`), Warmth (`2700 K` / `3000 K` / `4000 K`), **Power On/Off**, **15%–100% Dimmer** |
| **Code Organization** | 9 files under `cursor/src/` (minimal, direct) | 19 files under `antigravity/src/` (split lamps, materials, and UI components) |

---

## Code Walkthrough Structure

```text
threejs-cursor-vs-antigravity/
├── render.yaml                  # Render Blueprint deploying both static sites
├── screenshots/
│   ├── cursor/                  # All 6 Cursor desktop & mobile screenshots
│   └── antigravity/             # All 7 Antigravity desktop & mobile screenshots
├── cursor/                      # Cursor-generated build (Atelier Vela)
│   ├── PLAN.md
│   ├── DESIGN.md
│   └── src/
│       ├── app/                 # App shell & state store
│       ├── content/catalog.ts   # 5 lamps, finishes, camera presets
│       ├── stage/               # Canvas Stage.tsx + single-file scene.tsx
│       └── ui/Showroom.tsx      # Unified overlay UI
└── antigravity/                 # Antigravity-generated build (Atelier)
    ├── PLAN.md
    ├── DESIGN.md
    └── src/
        ├── app/                 # App shell & reducer state
        ├── content/catalog.ts   # 5 lamps, finishes, Kelvin presets, camera presets
        ├── stage/               # Canvas Stage.tsx + interruptible CameraRig (rig.tsx)
        ├── scene/               # AtelierScene.tsx, materials.ts, and 5 lamp modules
        └── ui/                  # TopBar, SubjectList, DetailPanel, StatusOverlay
```

---

## Screenshots — Cursor (`Atelier Vela`)

### Desktop (1440×900)

| Vela (Floor Lamp) | Keel (Table Lamp) |
| :---: | :---: |
| ![Cursor Vela](./screenshots/cursor/01-vela-desktop.png) | ![Cursor Keel](./screenshots/cursor/02-keel-desktop.png) |

| Wick (Desk Lamp) | Quay (Lantern) |
| :---: | :---: |
| ![Cursor Wick](./screenshots/cursor/03-wick-desktop.png) | ![Cursor Quay](./screenshots/cursor/04-quay-desktop.png) |

| Moth (Pendant) | Mobile (390×844) |
| :---: | :---: |
| ![Cursor Moth](./screenshots/cursor/05-moth-desktop.png) | <img src="./screenshots/cursor/06-mobile.png" width="260" alt="Cursor Mobile" /> |

---

## Screenshots — Google Antigravity (`Atelier`)

### Desktop (1440×900)

| Solis Table | Arca Floor |
| :---: | :---: |
| ![Antigravity Solis Table](./screenshots/antigravity/01-solis-table-desktop.png) | ![Antigravity Arca Floor](./screenshots/antigravity/02-arca-floor-desktop.png) |

| Vesper Pendant | Canto Desk |
| :---: | :---: |
| ![Antigravity Vesper Pendant](./screenshots/antigravity/03-vesper-pendant-desktop.png) | ![Antigravity Canto Desk](./screenshots/antigravity/04-canto-desk-desktop.png) |

| Halo Sconce |
| :---: |
| ![Antigravity Halo Sconce](./screenshots/antigravity/05-halo-sconce-desktop.png) |

### Mobile (390×844)

| Collapsed Sheet | Expanded Customize Sheet |
| :---: | :---: |
| <img src="./screenshots/antigravity/06-mobile-collapsed.png" width="260" alt="Antigravity Mobile Collapsed" /> | <img src="./screenshots/antigravity/07-mobile-expanded.png" width="260" alt="Antigravity Mobile Expanded" /> |

---

## Running Locally

```bash
# Run Cursor build
cd cursor
npm install
npm run dev

# Run Antigravity build
cd ../antigravity
npm install
npm run dev
```

## Deploy to Render

This repository includes a root [`render.yaml`](./render.yaml) Blueprint defining both static web services (`atelier-vela-cursor` and `atelier-antigravity`) with `npm install && npm run build` and `dist` publish paths.
