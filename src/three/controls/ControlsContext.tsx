import { createContext, useContext } from "react";
import type { MutableRefObject } from "react";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";

export type OrbitControlsRef = MutableRefObject<OrbitControlsImpl | null>;

type ControlsContextValue = {
  orbit: OrbitControlsRef | null;
};

const ControlsContext = createContext<ControlsContextValue>({
  orbit: null,
});

export const useControlsApi = () => useContext(ControlsContext);

export default ControlsContext;
