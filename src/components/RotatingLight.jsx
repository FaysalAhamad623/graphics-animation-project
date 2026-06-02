import { useRef } from "react";
import { useFrame } from "@react-three/fiber";

export default function RotatingLight() {
  const lightRef = useRef();

useFrame(({ clock }) => {
  const t = clock.getElapsedTime();

  lightRef.current.position.x = -8 + Math.cos(t) * 8;
  lightRef.current.position.z = 0 + Math.sin(t) * 8;
  lightRef.current.position.y = 10;
});

  return (
   <pointLight
  ref={lightRef}
  intensity={40}
  distance={50}
  decay={1}
  position={[-8, 10, 0]}
/>
  );
}