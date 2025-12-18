export default function Lighting() {
  return (
    <>
      {/* Main directional light (like sun) */}
      <directionalLight
        position={[10, 10, 5]}
        intensity={1.2}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-left={-10}
        shadow-camera-right={10}
        shadow-camera-top={10}
        shadow-camera-bottom={-10}
        color="#ffffff"
      />
      
      {/* Fill light */}
      <directionalLight
        position={[-5, 5, -5]}
        intensity={0.4}
        color="#4f46e5"
      />
      
      {/* Ambient for overall illumination */}
      <ambientLight intensity={0.3} color="#ffffff" />
      
      {/* Accent lights around the scene */}
      <pointLight position={[0, 5, 0]} color="#00dbde" intensity={0.5} distance={15} />
      <pointLight position={[15, 5, 0]} color="#fc00ff" intensity={0.3} distance={15} />
      <pointLight position={[-15, 5, 0]} color="#00ff87" intensity={0.3} distance={15} />
    </>
  )
}