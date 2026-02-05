import { PerspectiveCamera } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useEffect, useRef } from "react";
import type { PerspectiveCamera as PerspectiveCameraImpl } from "three";
import { useControlsApi } from "../controls/ControlsContext";
import { useViewerStore } from "../store/viewerStore";

export function CameraRig() {
  const cameraConfig = useViewerStore((state) => state.camera);
  const cameraLayer = useViewerStore((state) => state.cameraLayer);
  const controlsApi = useControlsApi();
  const cameraRef = useRef<PerspectiveCameraImpl | null>(null);

  useEffect(() => {
    if (!cameraRef.current) return;
    cameraRef.current.layers.enable(cameraLayer);
  }, [cameraLayer]);

  useFrame(() => {
    const camera = cameraRef.current;
    if (!camera) return;

    if (camera.position.y < cameraConfig.minHeight) {
      camera.position.y = cameraConfig.minHeight;
    }

    const orbitControls = controlsApi.orbit?.current;
    if (orbitControls && orbitControls.target.y < cameraConfig.minHeight) {
      orbitControls.target.y = cameraConfig.minHeight;
    }
  });

  return (
    <PerspectiveCamera
      ref={cameraRef}
      makeDefault
      fov={cameraConfig.fov}
      near={cameraConfig.near}
      far={cameraConfig.far}
      position={cameraConfig.position}
    />
  );
}
