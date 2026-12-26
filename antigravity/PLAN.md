# Three.js UI platform — plan

Status: **building**. Decisions are locked. The design pass is in `DESIGN.md`. Application code follows that pass.

This file is the architecture and roadmap. The product choices are recorded under Decisions. The design pass (color, type, lamp silhouettes) still waits for your start command.

## Recommendation

Build one focused product, not a gallery of unrelated WebGL tricks.

The topic that makes the strongest Three.js frontend is a **spatial product studio**: a full-viewport 3D stage for a small catalog of physical objects, with a real interface around it (choose a piece, orbit it, change a material or finish, read the specs). The 3D view is the product. The panels exist to change that view and explain it.

**Atelier** is the chosen topic. A fictional lighting studio. Four to six original lamps, built in code (no scraped models). You select one, the camera moves to a saved view, and a side panel swaps shade, metal, and light warmth. The page should feel like a quiet showroom, not a template dashboard.

The other topics below were the alternatives. They are not in this build.

## Topics

Chosen: **Atelier**. The others stay here as the set that was considered.

### 1. Atelier — spatial product studio (recommended)

A showroom for a made-up lighting studio.

- Why Three.js belongs here: materials, shadows, light temperature, and orbit are the thing you came to see. A photo grid cannot do the material swap.
- Interface: full-bleed stage, a short list of pieces, a detail column (name, dimensions, finish choices), reset-view and next/previous controls.
- Scene: one object in frame. The room is a simple ground, a wall, and controlled light. No walkable maze.
- Risk: if the lamps are generic primitives with no designed silhouette, it looks like a demo. The design pass has to invent specific forms before code.

### 2. Night Gallery — walkable exhibition

A small set of rooms. Works hang on walls. A floor plan and a guided path tell you where you are.

- Why Three.js belongs here: you move through space. Hotspots open writing about each work.
- Interface: click-to-move or a short list of rooms, a “you are here” plan, a panel for the work in front of you.
- Risk: navigation and collision eat the schedule. The UI becomes a minimap strapped to a game. Easy to feel impressive and hard to finish well.

### 3. Orrery — an instrument, not a website

A solar system or sky clock. Select a body, scrub time, read distance and period. Labels stay readable while the model turns.

- Why Three.js belongs here: scale, orbit, and time are spatial.
- Interface: a time control, a body list, a readout. Chrome looks like an instrument bezel around the model.
- Risk: science accuracy versus a beautiful lie. I will not invent precise ephemeris data. If you pick this, the readout is clearly a designed illustration unless you later supply a data source.

### 4. Foundry — material and light lab

The subject is the renderer itself: environment, exposure, metal, clearcoat, and a few post effects, applied to one hero object.

- Why Three.js belongs here: every control maps to a visible change.
- Interface: a bench of controls and one object.
- Risk: it teaches the engine more than it feels like a product someone would return to. Weakest choice if this needs to read as a designed website.

### 5. House — your own portfolio in space

Your projects become rooms or objects. I will only build this if you paste the real projects (title, one-paragraph description, link, year). I will not invent your career.

## What this site is

A single-page frontend. One stage, one selected subject, DOM chrome drawn over the canvas. No account, no backend, no CMS, no payments.

The job of the page, once a topic is chosen:

1. Show the characteristic object immediately. No marketing hero above a tiny canvas.
2. Make the next action obvious: choose another subject, or change the one in frame.
3. Keep type and panels quiet so the 3D image stays primary.
4. Stay usable with a keyboard, with motion reduced, and on a narrow screen.

## Architecture

The shell stays the same across topics. The scene module changes.

```
DOM shell (HTML, CSS, app state)
  mark, subject list, detail, view controls, loading, errors
        |
        |  selected id, hover id, camera intent, quality, reduced motion
        v
Stage (one WebGL canvas, full viewport)
  renderer, camera rig, lights, environment, post (only if the subject needs it)
        |
        v
Topic scene
  Atelier objects  |  gallery rooms  |  orrery bodies  |  foundry sample
        |
        v
Content module
  names, copy, specs, camera presets, material options
```

### Layout

The stage is the page background, not a card. Chrome floats on it.

```
+------------------------------------------------------+
|  mark                              reset    next    |
|                                                      |
|                     STAGE                            |
|                                                      |
|  subject                                             |
|  subject          +------------------------------+   |
|  subject          |  name                        |   |
|                   |  one sentence                |   |
|                   |  choices that change the 3D  |   |
|                   +------------------------------+   |
+------------------------------------------------------+
```

Narrow screens: the detail column becomes a bottom sheet. The list stays reachable. The canvas keeps a real height. Hover-only actions get a visible tap equivalent.

Alignment: left-aligned reading column. The 3D subject sits on the optical center of the free space, not the center of the whole window, so it does not hide under the panel.

### State

One small store, owned by the DOM app, read by the scene:

| State | Role |
| --- | --- |
| `selectedId` | What is in frame. Drives copy, camera preset, and which controls exist. |
| `hoveredId` | Pointer highlight only. Never the only way to discover something. |
| `cameraIntent` | `intro`, `frame`, `detail`, or `user`. User orbit wins over an in-flight move and can interrupt it. |
| `options` | Topic-specific choices (finish, room, time). |
| `loadState` | `loading`, `ready`, `failed`. The UI says what failed and how to retry. |
| `quality` | `high` or `low`, chosen from device pixel ratio, a rough GPU signal, and `prefers-reduced-motion`. |
| `reducedMotion` | Mirrors the OS setting. Idle rotation stops. Camera cuts or eases very little. |

No global animation loop driving the UI. The canvas loop updates the scene. DOM updates happen when state changes.

### Scene rules

- One renderer, one scene, one active camera rig.
- Lights and environment are a rig for the topic, not a pile of leftover spotlights.
- Geometries and materials are disposed when a subject is replaced.
- Text the visitor must read stays in HTML. Three.js text is only for marks that belong on the object.
- Pointer raycasting selects objects. The same selection is available from the list and from next/previous buttons.
- The canvas is not a keyboard trap. Tab moves through the real controls. Arrow keys move the subject list.
- `prefers-reduced-motion: reduce` disables decorative spin and continuous camera drift.
- Pixel ratio is capped. The tab pauses rendering when it is hidden.
- Postprocessing is off on the low quality tier, and off entirely unless the chosen topic needs it.

### Content rules

- Copy is written for the visitor: what the thing is, and what a control does. Sentence case. Buttons name the action (`Reset view`, `Next lamp`).
- Spec numbers use tabular figures.
- Empty and error states tell the person what to do next.
- Models are original geometry, or CC0 files you explicitly approve. No ripped commercial models.
- Colors, type, and the exact palette are **not** chosen in this document. They are designed in a short token pass after the topic is locked, then reviewed before components are written. A cream page with a terracotta accent, a black page with one acid accent, and a generic card grid are treated as defaults to avoid unless the subject actually calls for them.

### Stack (decided)

**Vite + React + React Three Fiber + drei.**

Selection, panels, and the canvas share one component tree. The scene is JSX. DOM overlays stay normal React.

Versions follow the installed `threejs-react-three-fiber` skill: `three` r188, `@react-three/fiber` 9.8, `@react-three/drei` 10.7, React 19. Resolved via npm: `react@19.3.1`, `three@0.188.0`, `@react-three/fiber@9.8.2`, `@react-three/drei@10.7.9`. WebGL renderer. WebGPU stays out of this build.

File layout:

```
index.html
package.json
vite.config.ts
src/
  main.tsx
  styles.css
  app/App.tsx              shell
  app/state.ts             selected subject, options, quality
  content/catalog.ts       copy, specs, presets
  stage/Stage.tsx          canvas, dpr cap, pause when hidden
  stage/rig.tsx            camera, lights, environment
  scene/                   topic only
  ui/                      list, detail, buttons
```

### Skills already in this project

Installed into `.agents/skills/` (project copy, not global):

| Skill | Source | Why it is here |
| --- | --- | --- |
| `frontend-design` | `anthropics/skills` (about 1.3M installs) | Distinct visual direction from the subject. Token pass before code. One bold element, quiet chrome. |
| `web-design-guidelines` | `vercel-labs/agent-skills` (about 1.0M installs) | Accessibility, focus, forms, reduced motion, content rules. Used as a review checklist before the build is called done. |
| `apple-design` | `emilkowalski/skills` | Pointer-down feedback, interruptible motion, springs that can be grabbed mid-move, reduced motion. |
| `animation-vocabulary` | `emilkowalski/skills` | Names motion precisely so the build does not invent vague effects. |
| `threejs-react-three-fiber` | `cloudai-x/threejs-skills` (about 30k installs, repo about 5.7k stars) | Scene setup, versions, and R3F patterns for the chosen stack. |

A low-install vanilla Three.js skill was skipped. This build does not use vanilla Three.js.

## Roadmap

Each phase ends before the next one starts. I do not skip to polish.

### 0. Decisions — done

Recorded below. Still no app code until you say to start.

### 1. Design pass — first work after you say start

A short addition to this file, or a sibling `DESIGN.md` if you prefer one file per concern:

- Subject, audience, and the one job of the page.
- 4–6 named colors.
- One or two typefaces and a type scale.
- Motion: one intro, then only motion that answers an action. Camera moves are interruptible.
- ASCII layout checked against the topic, not against a generic landing page.

I review that pass against the subject before writing components. If it could be any other WebGL page, I change it.

### 2. Shell

Vite project, stage that fills the window, loading and failure UI, design tokens applied, no topic geometry yet beyond a stand-in. Keyboard focus visible. Reduced motion honored.

### 3. Topic scene

The real subjects, lighting rig, and camera presets. Selecting an item from the list frames it. Materials or the topic’s real controls change the picture.

### 4. Interface completion

Detail copy, the narrow-screen sheet, empty and error states, next/previous, reset view. Every pointer action has a control that is not hover-only.

### 5. Hardening

Performance tier, dispose on swap, pause when hidden, contrast of HTML on top of a moving image (solid or blurred panel behind type, not raw text on the render). Review against the web interface guidelines. Exercise the flow in the browser: load, select, change a control, keyboard, narrow viewport, reduced motion.

### Out of scope unless you add it later

Accounts, a backend, a CMS, multiple unrelated demos, VR, physics puzzles, a blog, analytics, and deployment. Deployment can be a later step after the page works locally.

## Decisions

1. **Topic.** Atelier, a fictional lighting showroom.
2. **Stack.** Vite, React 19, React Three Fiber, drei.
3. **Purpose.** A finished piece you can show. The brand and the picture come before tutorial commentary in the code.
4. **Content.** I invent the studio, the lamps, and the copy. Original geometry only.
5. **Screens.** Desktop-first, with a working phone layout (detail becomes a bottom sheet).

Minor parameters stay for the design pass: exact colors, type, camera fov, shadow map size, tone mapping, and control ranges. I will record them there so you can correct them before components are written.
