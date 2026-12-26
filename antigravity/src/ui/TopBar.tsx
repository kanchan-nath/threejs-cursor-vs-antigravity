import type { CameraIntent } from "../app/state";

interface TopBarProps {
  cameraIntent: CameraIntent;
  onResetView: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export function TopBar({
  cameraIntent,
  onResetView,
  onPrev,
  onNext
}: TopBarProps) {
  const isUserMoved = cameraIntent === "user";

  return (
    <header className="topbar">
      <div className="brand-group">
        <span className="brand-mark" translate="no">
          Atelier
        </span>
        <span className="brand-sub">Architectural lighting</span>
      </div>

      <div className="topbar-actions">
        <button
          type="button"
          className={`btn ${isUserMoved ? "btn-accent" : ""}`}
          onClick={onResetView}
        >
          Reset view
        </button>
        <button
          type="button"
          className="btn btn-step"
          onClick={onPrev}
          aria-label="Previous lamp"
        >
          Prev
        </button>
        <button
          type="button"
          className="btn btn-step"
          onClick={onNext}
          aria-label="Next lamp"
        >
          Next
        </button>
      </div>
    </header>
  );
}
