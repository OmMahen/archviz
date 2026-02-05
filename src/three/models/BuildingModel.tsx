import { useGLTF } from "@react-three/drei";

const MODEL_PATH = "/models/building.glb";

export function BuildingModel() {
  const { scene } = useGLTF(MODEL_PATH);

  return (
    <group name="BuildingModel">
      <primitive object={scene} />
    </group>
  );
}

useGLTF.preload(MODEL_PATH);
