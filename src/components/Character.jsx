import { useRef, useEffect } from 'react'
import { useFrame } from '@react-three/fiber'
import { useGLTF, KeyboardControls } from '@react-three/drei'
import * as THREE from 'three'

export default function Character() {
  const { scene } = useGLTF('/models/character.glb')
  const characterRef = useRef()
  const characterScene = scene.clone()
  
  // Walking state
  const velocity = useRef(new THREE.Vector3(0, 0, 0))
  const direction = useRef(new THREE.Vector3(0, 0, 0))
  const isWalking = useRef(false)
  
  // Keyboard controls setup
  const keys = useRef({
    ArrowUp: false,
    ArrowDown: false,
    ArrowLeft: false,
    ArrowRight: false,
    KeyW: false,
    KeyS: false,
    KeyA: false,
    KeyD: false
  })
  
  // Set up keyboard event listeners
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (keys.current.hasOwnProperty(e.code)) {
        keys.current[e.code] = true
        isWalking.current = true
      }
    }
    
    const handleKeyUp = (e) => {
      if (keys.current.hasOwnProperty(e.code)) {
        keys.current[e.code] = false
        
        // Check if any key is still pressed
        const anyKeyPressed = Object.values(keys.current).some(val => val)
        isWalking.current = anyKeyPressed
      }
    }
    
    window.addEventListener('keydown', handleKeyDown)
    window.addEventListener('keyup', handleKeyUp)
    
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      window.removeEventListener('keyup', handleKeyUp)
    }
  }, [])
  
  // Walking animation
  useFrame((state, delta) => {
    if (!characterRef.current) return
    
    // Reset direction
    direction.current.set(0, 0, 0)
    
    // Calculate movement based on keys
    const speed = 5 * delta  // 5 units per second
    
    // Forward/Backward (W/S or Arrow Up/Down)
    if (keys.current.ArrowUp || keys.current.KeyW) {
      direction.current.z -= speed
    }
    if (keys.current.ArrowDown || keys.current.KeyS) {
      direction.current.z += speed
    }
    
    // Left/Right (A/D or Arrow Left/Right)
    if (keys.current.ArrowLeft || keys.current.KeyA) {
      direction.current.x -= speed
    }
    if (keys.current.ArrowRight || keys.current.KeyD) {
      direction.current.x += speed
    }
    
    // Apply movement
    if (direction.current.length() > 0) {
      // Normalize for diagonal movement
      direction.current.normalize()
      
      // Move character
      characterRef.current.position.x += direction.current.x * speed
      characterRef.current.position.z += direction.current.z * speed
      
      // Rotate character to face movement direction
      const targetRotation = Math.atan2(direction.current.x, direction.current.z)
      characterRef.current.rotation.y = THREE.MathUtils.lerp(
        characterRef.current.rotation.y,
        targetRotation,
        0.1
      )
      
      // Walking animation (bobbing effect)
      const walkBounce = Math.sin(state.clock.elapsedTime * 10) * 0.05
      characterRef.current.position.y = 4.2 + walkBounce
    } else {
      // Idle animation (gentle floating)
      const idleFloat = Math.sin(state.clock.elapsedTime * 0.5) * 0.05
      characterRef.current.position.y = 4.2 + idleFloat
    }
    
    // Smooth rotation when walking
    // characterRef.current.rotation.y += delta * 0.5
  })
  
  // Optimize model
  characterScene.traverse((child) => {
    if (child.isMesh) {
      child.castShadow = true
      child.receiveShadow = true
    }
  })
  
  return (
    <KeyboardControls
      map={[
        { name: 'forward', keys: ['ArrowUp', 'KeyW'] },
        { name: 'backward', keys: ['ArrowDown', 'KeyS'] },
        { name: 'left', keys: ['ArrowLeft', 'KeyA'] },
        { name: 'right', keys: ['ArrowRight', 'KeyD'] },
        { name: 'jump', keys: ['Space'] }
      ]}
    >
      <group ref={characterRef} position={[0, 4.2, 0]}>
        <primitive object={characterScene} scale={2} />
        
        {/* Character glow */}
        <pointLight
          position={[0, 1, 0]}
          color={isWalking.current ? "#00ff00" : "#00dbde"}
          intensity={0.5}
          distance={8}
        />
        
        {/* Walking direction indicator */}
        {isWalking.current && (
          <mesh position={[0, -0.5, 0]}>
            <coneGeometry args={[0.3, 1, 8]} />
            <meshBasicMaterial color="#00ff00" />
          </mesh>
        )}
      </group>
    </KeyboardControls>
  )
}