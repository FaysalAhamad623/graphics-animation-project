import { useRef } from "react";
import { useFrame } from "@react-three/fiber";

function Swing() {
  const swingRef = useRef();

  useFrame(({ clock }) => {
    if (swingRef.current) {
      swingRef.current.rotation.z =
        Math.sin(clock.getElapsedTime() * 2) * 0.5;
    }
  });

  return (
    <group position={[2, 2, 0]}>
      <mesh position={[-1, 0, 0]}>
        <boxGeometry args={[0.2, 4, 0.2]} />
        <meshStandardMaterial color="gray" />
      </mesh>

      <mesh position={[1, 0, 0]}>
        <boxGeometry args={[0.2, 4, 0.2]} />
        <meshStandardMaterial color="gray" />
      </mesh>

      <mesh position={[0, 2, 0]}>
        <boxGeometry args={[2.5, 0.2, 0.2]} />
        <meshStandardMaterial color="gray" />
      </mesh>

      <group ref={swingRef} position={[0, 1, 0]}>
        <mesh position={[-0.3, -0.7, 0]}>
          <boxGeometry args={[0.05, 1.4, 0.05]} />
          <meshStandardMaterial color="white" />
        </mesh>

        <mesh position={[0.3, -0.7, 0]}>
          <boxGeometry args={[0.05, 1.4, 0.05]} />
          <meshStandardMaterial color="white" />
        </mesh>

        <mesh position={[0, -1.4, 0]}>
          <boxGeometry args={[0.8, 0.1, 0.4]} />
          <meshStandardMaterial color="orange" />
        </mesh>
      </group>
    </group>
  );
}

function Slide() {
  return (
    <group position={[10, 0, 0]}>
      {/* Tower */}
      <mesh position={[0, 2, 0]}>
        <boxGeometry args={[1.5, 4, 1.5]} />
        <meshStandardMaterial color="red" />
      </mesh>

      {/* Platform */}
      <mesh position={[0, 4.2, 0]}>
        <boxGeometry args={[2, 0.2, 2]} />
        <meshStandardMaterial color="yellow" />
      </mesh>

      {/* Slide Ramp */}
      <mesh position={[2.2, 2.5, 0]} rotation={[0, 0, -0.8]}>
        <boxGeometry args={[5, 0.35, 1.2]} />
        <meshStandardMaterial color="orange" />
      </mesh>

      {/* Ladder Left */}
      <mesh position={[-1, 2, 0]} rotation={[0, 0, 0.35]}>
        <boxGeometry args={[0.15, 4, 0.15]} />
        <meshStandardMaterial color="gray" />
      </mesh>

      {/* Ladder Right */}
      <mesh position={[-0.4, 2, 0]} rotation={[0, 0, -0.35]}>
        <boxGeometry args={[0.15, 4, 0.15]} />
        <meshStandardMaterial color="gray" />
      </mesh>

      {/* Bottom Support */}
      <mesh position={[3.8, 0.7, 0]}>
        <boxGeometry args={[0.2, 1.4, 0.2]} />
        <meshStandardMaterial color="gray" />
      </mesh>
    </group>
  );
}

function Bench() {
  return (
    <group position={[6, 0.8, 6]}>
      <mesh>
        <boxGeometry args={[3, 0.3, 0.8]} />
        <meshStandardMaterial color="brown" />
      </mesh>

      <mesh position={[-1.2, -0.6, 0]}>
        <boxGeometry args={[0.15, 1.2, 0.15]} />
        <meshStandardMaterial color="black" />
      </mesh>

      <mesh position={[1.2, -0.6, 0]}>
        <boxGeometry args={[0.15, 1.2, 0.15]} />
        <meshStandardMaterial color="black" />
      </mesh>
    </group>
  );
}

function Seesaw() {
  const seesawRef = useRef();

  useFrame(({ clock }) => {
    if (seesawRef.current) {
      seesawRef.current.rotation.z =
        Math.sin(clock.getElapsedTime() * 2) * 0.3;
    }
  });

  return (
    <group position={[6, 1, -8]}>
      <mesh position={[0, -0.5, 0]}>
        <boxGeometry args={[0.4, 1, 0.4]} />
        <meshStandardMaterial color="gray" />
      </mesh>

      <mesh ref={seesawRef}>
        <boxGeometry args={[6, 0.25, 0.4]} />
        <meshStandardMaterial color="yellow" />
      </mesh>
    </group>
  );
}

function Tree({ position }) {
  return (
    <group position={position}>
      {/* Trunk */}
      <mesh position={[0, 1.5, 0]}>
        <cylinderGeometry args={[0.3, 0.3, 3]} />
        <meshStandardMaterial color="#8B4513" />
      </mesh>

      {/* Leaves */}
      <mesh position={[0, 3.5, 0]}>
        <sphereGeometry args={[1.5, 20, 20]} />
        <meshStandardMaterial color="#228B22" />
      </mesh>
    </group>
  );
}

export default function Playground() {
  return (
    <>
      <Swing />
      <Slide />
      <Bench />
      <Seesaw />

      <Tree position={[-22, 0, -22]} />
      <Tree position={[-22, 0, 22]} />
      <Tree position={[22, 0, -22]} />
      <Tree position={[22, 0, 22]} />
    </>
  );
}