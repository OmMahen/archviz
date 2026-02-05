export function Lighting() {
  return (
    <group name="Lighting">
      <ambientLight intensity={0.4} />
      <directionalLight
        castShadow
        position={[12, 18, 8]}
        intensity={1.1}
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
      />
    </group>
  );
}
