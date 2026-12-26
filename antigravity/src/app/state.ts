import { useCallback, useEffect, useReducer } from "react";
import {
  LAMPS,
  type LampId,
  type LampOptions,
  type MetalFinishId,
  type ShadeFinishId,
  type WarmthId
} from "../content/catalog";

export type CameraIntent = "intro" | "frame" | "detail" | "user";
export type LoadState = "loading" | "ready" | "failed";
export type QualityTier = "high" | "low";

export interface AppState {
  selectedId: LampId;
  hoveredId: LampId | null;
  cameraIntent: CameraIntent;
  cameraResetSeq: number;
  optionsById: Record<LampId, LampOptions>;
  loadState: LoadState;
  errorMessage: string | null;
  quality: QualityTier;
  reducedMotion: boolean;
  sheetExpanded: boolean;
}

type Action =
  | { type: "SELECT_LAMP"; id: LampId }
  | { type: "STEP_LAMP"; delta: 1 | -1 }
  | { type: "SET_HOVERED"; id: LampId | null }
  | { type: "SET_CAMERA_INTENT"; intent: CameraIntent }
  | { type: "RESET_VIEW" }
  | { type: "UPDATE_OPTION"; patch: Partial<LampOptions> }
  | { type: "SET_LOAD_STATE"; loadState: LoadState; errorMessage?: string | null }
  | { type: "SET_REDUCED_MOTION"; reducedMotion: boolean }
  | { type: "TOGGLE_SHEET"; expanded?: boolean };

function buildInitialOptions(): Record<LampId, LampOptions> {
  const map = {} as Record<LampId, LampOptions>;
  for (const lamp of LAMPS) {
    map[lamp.id] = { ...lamp.defaults };
  }
  return map;
}

function readInitialLampFromUrl(): LampId {
  if (typeof window === "undefined") return LAMPS[0].id;
  const param = new URLSearchParams(window.location.search).get("lamp");
  const match = LAMPS.find((lamp) => lamp.id === param);
  return match ? match.id : LAMPS[0].id;
}

function detectInitialReducedMotion(): boolean {
  if (typeof window === "undefined" || !window.matchMedia) return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function detectQualityTier(reducedMotion: boolean): QualityTier {
  if (typeof window === "undefined") return "high";
  const cores = navigator.hardwareConcurrency ?? 4;
  const lowDpr = (window.devicePixelRatio ?? 1) < 1.25 && cores <= 2;
  if (reducedMotion || lowDpr || cores <= 2) {
    return "low";
  }
  return "high";
}

function createInitialState(): AppState {
  const reducedMotion = detectInitialReducedMotion();
  return {
    selectedId: readInitialLampFromUrl(),
    hoveredId: null,
    cameraIntent: reducedMotion ? "frame" : "intro",
    cameraResetSeq: 0,
    optionsById: buildInitialOptions(),
    loadState: "loading",
    errorMessage: null,
    quality: detectQualityTier(reducedMotion),
    reducedMotion,
    sheetExpanded: false
  };
}

function reducer(state: AppState, action: Action): AppState {
  switch (action.type) {
    case "SELECT_LAMP": {
      if (action.id === state.selectedId) {
        return {
          ...state,
          cameraIntent: "frame",
          cameraResetSeq: state.cameraResetSeq + 1
        };
      }
      return {
        ...state,
        selectedId: action.id,
        cameraIntent: "frame",
        cameraResetSeq: state.cameraResetSeq + 1
      };
    }
    case "STEP_LAMP": {
      const idx = LAMPS.findIndex((lamp) => lamp.id === state.selectedId);
      const nextIdx = (idx + action.delta + LAMPS.length) % LAMPS.length;
      return {
        ...state,
        selectedId: LAMPS[nextIdx].id,
        cameraIntent: "frame",
        cameraResetSeq: state.cameraResetSeq + 1
      };
    }
    case "SET_HOVERED":
      if (state.hoveredId === action.id) return state;
      return { ...state, hoveredId: action.id };
    case "SET_CAMERA_INTENT":
      if (state.cameraIntent === action.intent) return state;
      return { ...state, cameraIntent: action.intent };
    case "RESET_VIEW":
      return {
        ...state,
        cameraIntent: "frame",
        cameraResetSeq: state.cameraResetSeq + 1
      };
    case "UPDATE_OPTION": {
      const current = state.optionsById[state.selectedId];
      return {
        ...state,
        optionsById: {
          ...state.optionsById,
          [state.selectedId]: {
            ...current,
            ...action.patch
          }
        }
      };
    }
    case "SET_LOAD_STATE":
      return {
        ...state,
        loadState: action.loadState,
        errorMessage: action.errorMessage ?? null
      };
    case "SET_REDUCED_MOTION":
      return {
        ...state,
        reducedMotion: action.reducedMotion,
        quality: detectQualityTier(action.reducedMotion)
      };
    case "TOGGLE_SHEET":
      return {
        ...state,
        sheetExpanded:
          action.expanded !== undefined ? action.expanded : !state.sheetExpanded
      };
    default:
      return state;
  }
}

export function useAtelierStore() {
  const [state, dispatch] = useReducer(reducer, undefined, createInitialState);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = () => {
      dispatch({ type: "SET_REDUCED_MOTION", reducedMotion: mq.matches });
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    const url = new URL(window.location.href);
    if (url.searchParams.get("lamp") !== state.selectedId) {
      url.searchParams.set("lamp", state.selectedId);
      window.history.replaceState(null, "", url.toString());
    }
  }, [state.selectedId]);

  const selectLamp = useCallback((id: LampId) => {
    dispatch({ type: "SELECT_LAMP", id });
  }, []);

  const stepLamp = useCallback((delta: 1 | -1) => {
    dispatch({ type: "STEP_LAMP", delta });
  }, []);

  const setHovered = useCallback((id: LampId | null) => {
    dispatch({ type: "SET_HOVERED", id });
  }, []);

  const setCameraIntent = useCallback((intent: CameraIntent) => {
    dispatch({ type: "SET_CAMERA_INTENT", intent });
  }, []);

  const resetView = useCallback(() => {
    dispatch({ type: "RESET_VIEW" });
  }, []);

  const setShade = useCallback((shade: ShadeFinishId) => {
    dispatch({ type: "UPDATE_OPTION", patch: { shade } });
  }, []);

  const setMetal = useCallback((metal: MetalFinishId) => {
    dispatch({ type: "UPDATE_OPTION", patch: { metal } });
  }, []);

  const setWarmth = useCallback((warmth: WarmthId) => {
    dispatch({ type: "UPDATE_OPTION", patch: { warmth } });
  }, []);

  const setPower = useCallback((power: boolean) => {
    dispatch({ type: "UPDATE_OPTION", patch: { power } });
  }, []);

  const setDimmer = useCallback((dimmer: number) => {
    dispatch({ type: "UPDATE_OPTION", patch: { dimmer, power: dimmer > 0 } });
  }, []);

  const setLoadState = useCallback(
    (loadState: LoadState, errorMessage?: string | null) => {
      dispatch({ type: "SET_LOAD_STATE", loadState, errorMessage });
    },
    []
  );

  const toggleSheet = useCallback((expanded?: boolean) => {
    dispatch({ type: "TOGGLE_SHEET", expanded });
  }, []);

  return {
    state,
    actions: {
      selectLamp,
      stepLamp,
      setHovered,
      setCameraIntent,
      resetView,
      setShade,
      setMetal,
      setWarmth,
      setPower,
      setDimmer,
      setLoadState,
      toggleSheet
    }
  };
}
