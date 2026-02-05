import { OrbitControls } from "@react-three/drei";
import { useRef } from "react";
import type { ReactNode } from "react";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import ControlsContext from "./ControlsContext";
import { useViewerStore } from "../store/viewerStore";

type ControlsManagerProps = {
  children: ReactNode;
};

export function ControlsManager({ children }: ControlsManagerProps) {
  const controlMode = useViewerStore((state) => state.controlMode);
  const controls = useViewerStore((state) => state.controls);
  const orbitRef = useRef<OrbitControlsImpl | null>(null);

  return (
    <ControlsContext.Provider value={{ orbit: orbitRef }}>
      {controlMode === "orbit" ? (
        <OrbitControls
          ref={orbitRef}
          enableDamping={controls.enableDamping}
          dampingFactor={controls.dampingFactor}
          rotateSpeed={controls.rotateSpeed}
          zoomSpeed={controls.zoomSpeed}
          panSpeed={controls.panSpeed}
          enablePan
          enableZoom
          maxPolarAngle={controls.maxPolarAngle}
        />
      ) : null}
      {children}
    </ControlsContext.Provider>
  );
}
