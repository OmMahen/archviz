import { create } from "zustand";

export type ControlMode = "orbit" | "fps";

type CameraConfig = {
  fov: number;
  near: number;
  far: number;
  position: [number, number, number];
  minHeight: number;
};

type ControlsConfig = {
  enableDamping: boolean;
  dampingFactor: number;
  rotateSpeed: number;
  zoomSpeed: number;
  panSpeed: number;
  maxPolarAngle: number;
};

type ViewerState = {
  controlMode: ControlMode;
  setControlMode: (mode: ControlMode) => void;
  cameraLayer: number;
  setCameraLayer: (layer: number) => void;
  camera: CameraConfig;
  controls: ControlsConfig;
};

export const useViewerStore = create<ViewerState>((set) => ({
  controlMode: "orbit",
  setControlMode: (mode) => set({ controlMode: mode }),
  cameraLayer: 0,
  setCameraLayer: (layer) => set({ cameraLayer: layer }),
  camera: {
    fov: 60,
    near: 0.1,
    far: 1000,
    position: [10, 8, 10],
    minHeight: 0.2,
  },
  controls: {
    enableDamping: true,
    dampingFactor: 0.08,
    rotateSpeed: 0.7,
    zoomSpeed: 0.9,
    panSpeed: 0.8,
    maxPolarAngle: Math.PI / 2 - 0.05,
  },
}));
