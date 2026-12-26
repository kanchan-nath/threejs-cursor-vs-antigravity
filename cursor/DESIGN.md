# Atelier Vela — design pass

Reviewed against the subject before any components: a lighting showroom. The memorable thing is the lamp and its light. The interface is a paper specification lying over a dim plaster room. It is not a card grid, not a cream marketing page, and not a black page with one acid accent.

## Subject

Atelier Vela is a fictional lighting studio. The page shows five original lamps, one at a time. The visitor turns the lamp, then changes shade, metal, and light warmth. Those three controls are the point of the 3D view.

Finishes stay put when the lamp changes, so the same cloth and metal can be compared on the next piece.

The studio name, the five lamps, and the copy are invented for this piece. There is no real address and no founder story.

## Audience and job

Someone opening a finished frontend piece. The job of the page: see the lamp, choose another, change how it is made, read its size.

## Color

Named tokens. The only saturated color in the interface is absent on purpose. Color lives in the lamp.

| Token | Hex | Use |
| --- | --- | --- |
| Night | `#1a2420` | Controls that sit on the picture |
| Plaster | `#31403a` | Cyclorama wall |
| Floor | `#241f1b` | Ground |
| Paper | `#e5dfd4` | The specification sheet and the selected lamp chip |
| Ink | `#17211c` | Text on paper |
| Ink soft | `#5c675f` | Secondary text on paper |

Night text on controls is `#f3f0e8`. Shade, metal, and warmth colors are materials in the scene, listed in `src/content/catalog.ts`, not interface chrome.

## Type

Two families.

- **Bodoni Moda** for the studio name and the lamp name. High contrast, like a printed lighting catalog. Optical sizing on.
- **Outfit** for the list, controls, specs, and descriptions.

Lamp names are large, sentence case, left aligned. Line length of the description stays under 40 characters wide. Spec figures use tabular numbers.

## Layout

The stage is the full viewport. Chrome floats on it. Reading text is left aligned. On a wide screen the lamp is framed left of center so the sheet does not cover it. On a narrow screen the sheet becomes a bottom sheet and the lamp list is a horizontal row.

```
wide
+------------------------------------------------------+
| Atelier Vela                    Previous  Next  Reset|
|                                                      |
| Vela                                                 |
| Keel                     (lamp)                      |
| Wick                                                 |
|                         +-------------------------+  |
|                         | name                    |  |
|                         | description             |  |
|                         | shade / metal / light   |  |
|                         | specs                   |  |
|                         +-------------------------+  |
+------------------------------------------------------+
```

## Motion

One intro: the camera eases in from a step back when the page loads. After that, the camera moves only because the visitor chose a lamp, pressed Reset view, or dragged. A drag cancels an in-flight move. `prefers-reduced-motion` snaps the camera and drops button transitions. Nothing spins on its own.

## Principles

- The lamp is the bold element. Panels are quiet and solid so type never sits raw on the render.
- Every finish control changes the object in frame.
- Pointer orbit is extra. The list, next, previous, and reset work without dragging.
- Copy names the object and the action. Buttons say “Next lamp” and “Reset view”.
