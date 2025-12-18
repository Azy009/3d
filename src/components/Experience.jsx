import { Environment, Sky, Stars } from '@react-three/drei'
import Booth from './Booth'
import Character from './Character'
import Floor from './Floor'
import Lighting from './Lighting'

export default function Experience({ onBoothSelect, onLoaded }) {
  // Define booth positions in a circle
  const boothCount = 8
  const radius = 10
  const booths = []

  for (let i = 0; i < boothCount; i++) {
    const angle = (i / boothCount) * Math.PI * 2
    const x = Math.cos(angle) * radius
    const z = Math.sin(angle) * radius
    
    booths.push({
      id: i + 1,
      position: [x, 3.2, z],
      rotation: [0, -angle, 0], // Face center
      name: `Booth ${i + 1}`,
      color: getBoothColor(i),
      description: `This is booth number ${i + 1}. Explore our products and services!`
    })
  }

  function getBoothColor(index) {
    const colors = [
      '#00dbde', '#fc00ff', '#00ff87', '#ff9500',
      '#3a7bd5', '#ff416c', '#7b4397', '#dc2430'
    ]
    return colors[index % colors.length]
  }

  // Notify when loaded
  onLoaded?.()

  return (
    <>
      {/* Environment */}
      <Environment preset="city" background={false} />
      <Sky distance={450000} sunPosition={[100, 20, 100]} />
      <Stars radius={100} depth={50} count={5000} factor={4} fade />
      
      {/* Lighting */}
      <Lighting />
      
      {/* Character from your GLB */}
      <Character />

      {/* Floor from your GLB */}
      <Floor />
      
      
      {/* All Booths */}
      {booths.map((booth) => (
        <Booth
          key={booth.id}
          {...booth}
          onClick={() => onBoothSelect?.(booth)}
        />
      ))}
      
      {/* Center marker */}
      {/* <mesh position={[0, 0.1, 0]}>
        <cylinderGeometry args={[0.5, 0.5, 0.2, 32]} />
        <meshStandardMaterial 
          color="#ffffff"
          emissive="#00dbde"
          emissiveIntensity={0.5}
        />
      </mesh> */}
    </>
  )
}