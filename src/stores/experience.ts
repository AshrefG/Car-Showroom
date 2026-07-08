"use client";

import { create } from "zustand";
import type { PaintId } from "@/constants/design";
import type { QualityTier } from "@/three/quality";

/**
 * Continuous scroll progress of the cinematic track (0..1).
 * A mutable ref, NOT React state: the canvas reads it inside useFrame
 * at 60fps and must never trigger React re-renders.
 */
export const trackProgress = { current: 0 };

interface ExperienceState {
  /** Discrete state only; continuous values live in trackProgress. */
  paint: PaintId;
  quality: QualityTier;
  ready: boolean;
  /** False once the cinematic track has scrolled far out of view. */
  canvasActive: boolean;
  /** Model preselected for the test-drive form (set from the range). */
  selectedVehicle: string;
  setPaint: (paint: PaintId) => void;
  setQuality: (quality: QualityTier) => void;
  setReady: (ready: boolean) => void;
  setCanvasActive: (canvasActive: boolean) => void;
  setSelectedVehicle: (selectedVehicle: string) => void;
}

export const useExperienceStore = create<ExperienceState>((set) => ({
  paint: "portimao",
  quality: "medium",
  ready: false,
  canvasActive: true,
  selectedVehicle: "",
  setPaint: (paint) => set({ paint }),
  setQuality: (quality) => set({ quality }),
  setReady: (ready) => set({ ready }),
  setCanvasActive: (canvasActive) => set({ canvasActive }),
  setSelectedVehicle: (selectedVehicle) => set({ selectedVehicle }),
}));
