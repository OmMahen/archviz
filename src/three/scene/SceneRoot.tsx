import { Grid } from "@react-three/drei";
import { Lighting } from "../lights/Lighting";
import { BuildingModel } from "../models/BuildingModel";
import { InteractionLayer } from "../interactions/InteractionLayer";

export function SceneRoot() {
  return (
    <group name="SceneRoot">
      <Lighting />
      <Grid
        position={[0, 0, 0]}
        args={[50, 50]}
        cellSize={1}
        sectionSize={5}
        cellColor="#d5d9df"
        sectionColor="#b4b8bf"
        fadeDistance={40}
      />
      <BuildingModel />
      <InteractionLayer />
    </group>
  );
}
