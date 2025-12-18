import { useGLTF } from '@react-three/drei'

export default function Floor() {
  const { scene } = useGLTF('/models/floor.glb')
  
  // Clone and optimize
  const floorScene = scene.clone()
  
  floorScene.traverse((child) => {
    if (child.isMesh) {
      child.receiveShadow = true
      // Scale if needed
      child.scale.setScalar(1)
      // Position at ground level
      child.position.y = 0
    }
  })
  
  return <primitive object={floorScene} />
}

// Preload
useGLTF.preload('/models/floor.glb')