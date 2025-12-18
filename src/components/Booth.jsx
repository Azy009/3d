import { useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import { useGLTF, Html, Text, Float } from '@react-three/drei'

export default function Booth({ position, rotation, id, name, color, description, onClick }) {
  const boothRef = useRef()
  const { scene } = useGLTF('/models/booth.glb')
  const [hovered, setHovered] = useState(false)
  const [clicked, setClicked] = useState(false)
  
  // Clone scene
  const boothScene = scene.clone()
  
  // Animation
  useFrame((state) => {
    if (boothRef.current) {
      // Gentle floating
      boothRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 0.5) * 0.1
      
      // Scale on hover
      const targetScale = hovered ? 1.05 : 1.0
      boothRef.current.scale.lerp({ x: targetScale, y: targetScale, z: targetScale }, 0.1)
    }
  })
  
  // Optimize model
  boothScene.traverse((child) => {
    if (child.isMesh) {
      child.castShadow = true
      child.receiveShadow = true
      
      if (child.material) {
        // Make model look better
        child.material.roughness = 0.3
        child.material.metalness = 0.7
      }
    }
  })
  
  const handleClick = () => {
    setClicked(true)
    onClick?.()
  }
  
  return (
    <group
      ref={boothRef}
      position={position}
      rotation={rotation}
      onClick={handleClick}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
    >
      {/* Your GLB Booth Model */}
      <primitive 
        object={boothScene}
        scale={0.8} // Adjust based on your model
      />
      
      {/* Booth glow when hovered */}
      {hovered && (
        <pointLight
          position={[0, 2, 0]}
          color={color}
          intensity={1}
          distance={8}
        />
      )}
      
      {/* Floating Booth Name */}
      <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
        <Text
          position={[0, 4, 0]}
          fontSize={0.4}
          color={hovered ? '#ffffff' : color}
          outlineWidth={0.02}
          outlineColor="#000000"
          anchorX="center"
          anchorY="middle"
        >
          {name}
        </Text>
      </Float>
      
      {/* Interactive Indicator */}
      {hovered && (
        <Html position={[0, 3, 0]} center>
          <div style={{
            background: color,
            color: 'white',
            padding: '8px 16px',
            borderRadius: '20px',
            fontSize: '12px',
            fontWeight: 'bold',
            animation: 'pulse 2s infinite'
          }}>
            CLICK TO VIEW
          </div>
        </Html>
      )}
      
      {/* Add banner on booth */}
      <Html
        position={[0, 2.5, 1.5]}
        transform
        distanceFactor={10}
      >
        <div style={{
          background: `linear-gradient(135deg, ${color}66, ${color})`,
          color: 'white',
          padding: '12px 20px',
          borderRadius: '8px',
          fontSize: '14px',
          fontWeight: 'bold',
          textAlign: 'center',
          backdropFilter: 'blur(10px)',
          border: `2px solid ${color}`
        }}>
          VISIT BOOTH #{id}
        </div>
      </Html>
    </group>
  )
}

// Preload
useGLTF.preload('/models/booth.glb')