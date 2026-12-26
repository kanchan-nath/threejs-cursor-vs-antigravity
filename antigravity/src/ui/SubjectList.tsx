import { useRef, type KeyboardEvent } from "react";
import { LAMPS, type LampId } from "../content/catalog";

interface SubjectListProps {
  selectedId: LampId;
  hoveredId: LampId | null;
  onSelect: (id: LampId) => void;
  onHover: (id: LampId | null) => void;
}

export function SubjectList({
  selectedId,
  hoveredId,
  onSelect,
  onHover
}: SubjectListProps) {
  const buttonRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const handleKeyDown = (e: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex: number | null = null;
    if (e.key === "ArrowDown" || e.key === "ArrowRight") {
      nextIndex = (index + 1) % LAMPS.length;
    } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
      nextIndex = (index - 1 + LAMPS.length) % LAMPS.length;
    } else if (e.key === "Home") {
      nextIndex = 0;
    } else if (e.key === "End") {
      nextIndex = LAMPS.length - 1;
    }

    if (nextIndex !== null) {
      e.preventDefault();
      const target = LAMPS[nextIndex];
      onSelect(target.id);
      buttonRefs.current[nextIndex]?.focus();
    }
  };

  return (
    <nav className="subject-nav" aria-label="Lighting collection">
      <div role="tablist" aria-label="Select a luminaire" style={{ display: "contents" }}>
        {LAMPS.map((lamp, idx) => {
          const isSelected = lamp.id === selectedId;
          const isHovered = lamp.id === hoveredId;

          return (
            <button
              key={lamp.id}
              ref={(el) => {
                buttonRefs.current[idx] = el;
              }}
              type="button"
              role="tab"
              aria-selected={isSelected}
              tabIndex={isSelected ? 0 : -1}
              data-hovered={isHovered ? "true" : "false"}
              className="subject-item"
              onClick={() => onSelect(lamp.id)}
              onMouseEnter={() => onHover(lamp.id)}
              onMouseLeave={() => onHover(null)}
              onKeyDown={(e) => handleKeyDown(e, idx)}
            >
              <span>{lamp.name}</span>
              <span className="subject-dot" aria-hidden="true" />
            </button>
          );
        })}
      </div>
      <span className="subject-hint">Drag to orbit · Scroll to zoom</span>
    </nav>
  );
}
