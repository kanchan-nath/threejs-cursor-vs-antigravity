import type { LoadState } from "../app/state";

interface StatusOverlayProps {
  loadState: LoadState;
  errorMessage: string | null;
  onRetry: () => void;
}

export function StatusOverlay({
  loadState,
  errorMessage,
  onRetry
}: StatusOverlayProps) {
  if (loadState === "ready") return null;

  return (
    <div className="status-overlay" role="status" aria-live="polite">
      <div className="status-card">
        {loadState === "loading" ? (
          <>
            <h2 className="status-title">Preparing showroom…</h2>
            <p className="status-body">
              Setting up the architectural room, materials, and lighting rig.
            </p>
          </>
        ) : (
          <>
            <h2 className="status-title status-title-error">3D stage unavailable</h2>
            <p className="status-body">
              {errorMessage ||
                "WebGL failed to start in this browser window. Enable hardware acceleration or reload to retry."}
            </p>
            <button type="button" className="btn btn-accent" onClick={onRetry}>
              Reload stage
            </button>
          </>
        )}
      </div>
    </div>
  );
}
