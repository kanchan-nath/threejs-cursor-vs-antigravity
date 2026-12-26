import { useCallback } from "react";
import { getLampById } from "../content/catalog";
import { useAtelierStore } from "./state";
import { Stage } from "../stage/Stage";
import { TopBar } from "../ui/TopBar";
import { SubjectList } from "../ui/SubjectList";
import { DetailPanel } from "../ui/DetailPanel";
import { StatusOverlay } from "../ui/StatusOverlay";

export function App() {
  const { state, actions } = useAtelierStore();
  const activeLamp = getLampById(state.selectedId);
  const activeOptions = state.optionsById[state.selectedId];

  const handleReady = useCallback(() => {
    actions.setLoadState("ready");
  }, [actions]);

  const handleFail = useCallback(
    (msg: string) => {
      actions.setLoadState("failed", msg);
    },
    [actions]
  );

  const handleCameraSettled = useCallback(() => {
    actions.setCameraIntent("detail");
  }, [actions]);

  const handleUserOrbit = useCallback(() => {
    actions.setCameraIntent("user");
  }, [actions]);

  const handleRetry = useCallback(() => {
    window.location.reload();
  }, []);

  return (
    <main className="app-shell">
      <a href="#lamp-details" className="skip-link">
        Skip to luminaire controls
      </a>

      <Stage
        selectedId={state.selectedId}
        hoveredId={state.hoveredId}
        options={activeOptions}
        cameraIntent={state.cameraIntent}
        cameraResetSeq={state.cameraResetSeq}
        quality={state.quality}
        reducedMotion={state.reducedMotion}
        onReady={handleReady}
        onFail={handleFail}
        onHover={actions.setHovered}
        onSelect={actions.selectLamp}
        onCameraSettled={handleCameraSettled}
        onUserOrbit={handleUserOrbit}
      />

      <div className="chrome-layer">
        <TopBar
          cameraIntent={state.cameraIntent}
          onResetView={actions.resetView}
          onPrev={() => actions.stepLamp(-1)}
          onNext={() => actions.stepLamp(1)}
        />

        <div className="workspace-row">
          <SubjectList
            selectedId={state.selectedId}
            hoveredId={state.hoveredId}
            onSelect={actions.selectLamp}
            onHover={actions.setHovered}
          />

          <DetailPanel
            lamp={activeLamp}
            options={activeOptions}
            sheetExpanded={state.sheetExpanded}
            onToggleSheet={() => actions.toggleSheet()}
            onSetShade={actions.setShade}
            onSetMetal={actions.setMetal}
            onSetWarmth={actions.setWarmth}
            onSetPower={actions.setPower}
            onSetDimmer={actions.setDimmer}
          />
        </div>
      </div>

      <StatusOverlay
        loadState={state.loadState}
        errorMessage={state.errorMessage}
        onRetry={handleRetry}
      />
    </main>
  );
}
