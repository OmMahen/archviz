import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { CameraRig } from "./three/camera/CameraRig";
import { ControlsManager } from "./three/controls/ControlsManager";
import { SceneRoot } from "./three/scene/SceneRoot";
import "./App.css";

function App() {
  return (
    <div className="app">
      <Canvas shadows dpr={[1, 2]}>
        <ControlsManager>
          <CameraRig />
          <Suspense fallback={null}>
            <SceneRoot />
          </Suspense>
        </ControlsManager>
      </Canvas>
    </div>
  );
}

export default App;
