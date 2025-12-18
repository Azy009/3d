import { Suspense, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls, Preload, Stats, KeyboardControls } from '@react-three/drei'
import Experience from './components/Experience'
import './App.css'

export default function App() {
  const [selectedBooth, setSelectedBooth] = useState(null)
  const [loading, setLoading] = useState(true)

  // Hide loading after 2 seconds
  setTimeout(() => setLoading(false), 2000)

  return (
    <>
      {loading && (
        <div className="loading">
          <div>Loading 3D Expo...</div>
        </div>
      )}
<KeyboardControls
      map={[
        { name: 'forward', keys: ['ArrowUp', 'KeyW'] },
        { name: 'backward', keys: ['ArrowDown', 'KeyS'] },
        { name: 'left', keys: ['ArrowLeft', 'KeyA'] },
        { name: 'right', keys: ['ArrowRight', 'KeyD'] },
        { name: 'jump', keys: ['Space'] },
        { name: 'run', keys: ['ShiftLeft'] }
      ]}
    >
      <Canvas
        shadows
        camera={{
          position: [12, 24, 25],
          fov: 50,
          near: 0.1,
          far: 1000
        }}
        gl={{
          antialias: true,
          alpha: false
        }}
        style={{ opacity: loading ? 0 : 1 }}
      >
        <color attach="background" args={['#0a0a0f']} />
        
        <Suspense fallback={null}>
          <Experience 
            onBoothSelect={setSelectedBooth}
            onLoaded={() => setLoading(false)}
          />
          <Preload all />
        </Suspense>

        <OrbitControls
          enableZoom={true}
          enablePan={true}
          enableRotate={true}
          maxPolarAngle={Math.PI / 2}
          minDistance={3}
          maxDistance={20}
        />
        
        {/* For debugging - remove in production */}
        <Stats />
        {/* <axesHelper args={[5]} /> */}
      </Canvas>
</KeyboardControls>
      {/* UI Overlay */}
      {/* <div className="ui-overlay">
        <div className="instructions">
          <h1>3D EXPO WALKTHROUGH</h1>
          <p>←→ Drag to Look Around | Scroll to Zoom</p>
          <p>Click on Booths to Interact</p>
        </div>
        
        <div className="compass">N</div>
      </div> */}

      {/* Selected Booth Info */}
      {selectedBooth && (
        <div className="ui-overlay" style={{ pointerEvents: 'none' }}>
          <div style={{
            position: 'absolute',
            bottom: '20px',
            left: '20px',
            pointerEvents: 'auto'
          }}>
            <div className="booth-info" style={{ borderColor: selectedBooth.color }}>
              <h3>{selectedBooth.name}</h3>
              <p>{selectedBooth.description}</p>
              <button onClick={() => setSelectedBooth(null)}>
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}