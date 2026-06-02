import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";

import Building from "./components/Building";
import Playground from "./components/Playground";
import RotatingLight from "./components/RotatingLight";
import KeyboardControls from "./components/KeyboardControls";
import ShaderGround from "./components/ShaderGround";
import Sun from "./components/Sun";
export default function App() {
  return (
<Canvas camera={{ position: [0, 45, 35], fov: 70 }}>
          <color attach="background" args={["#87CEEB"]} />
      <ambientLight intensity={0.7} />

      <RotatingLight />
      <KeyboardControls />

      <ShaderGround />

      <Building />
      <Playground />
      <Sun />
      <OrbitControls target={[0, 0, 0]} />
    </Canvas>
  );
}
