export default function Sun() {
  return (
    <mesh position={[0, 30, -20]}>
      <sphereGeometry args={[3, 32, 32]} />
      <meshBasicMaterial color="yellow" />
    </mesh>
  );
}