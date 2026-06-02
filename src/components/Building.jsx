import { useLoader } from "@react-three/fiber";
import { useState } from "react";
import * as THREE from "three";

export default function Building() {
  const brickTexture = useLoader(
    THREE.TextureLoader,
    "/textures/brick.jpg"
  );

  const woodTexture = useLoader(
    THREE.TextureLoader,
    "/textures/wood.jpg"
  );

  const [useBrick, setUseBrick] = useState(true);

  return (
    <group>
      {/* Main Building */}
      <mesh
        position={[-15, 4, 0]}
        onClick={() => setUseBrick(!useBrick)}
      >
        <boxGeometry args={[8, 8, 8]} />
        <meshStandardMaterial
          map={useBrick ? brickTexture : woodTexture}
          roughness={0.7}
          metalness={0.1}
        />
      </mesh>

      {/* Roof */}
      <mesh
        position={[-15, 9, 0]}
        rotation={[0, Math.PI / 4, 0]}
      >
        <coneGeometry args={[5.5, 3, 4]} />
        <meshStandardMaterial color="#8B0000" />
      </mesh>

      {/* Door */}
      <mesh position={[-15, 2, 4.05]}>
        <boxGeometry args={[1.8, 4, 0.1]} />
        <meshStandardMaterial color="#6B4423" />
      </mesh>

      {/* Windows */}
      <mesh position={[-17, 5, 4.05]}>
        <boxGeometry args={[1.2, 1.2, 0.1]} />
        <meshStandardMaterial color="#87CEEB" />
      </mesh>

      <mesh position={[-13, 5, 4.05]}>
        <boxGeometry args={[1.2, 1.2, 0.1]} />
        <meshStandardMaterial color="#87CEEB" />
      </mesh>

      <mesh position={[-17, 3, 4.05]}>
        <boxGeometry args={[1.2, 1.2, 0.1]} />
        <meshStandardMaterial color="#87CEEB" />
      </mesh>

      <mesh position={[-13, 3, 4.05]}>
        <boxGeometry args={[1.2, 1.2, 0.1]} />
        <meshStandardMaterial color="#87CEEB" />
      </mesh>
    </group>
  );
}