'use client'

import { Canvas } from '@react-three/fiber'
import { OrbitControls, Environment, ContactShadows, PerspectiveCamera } from '@react-three/drei'
import { SC6000M } from './SC6000M'

export default function SC6000MScene() {
  return (
    <div style={{ width: '100vw', height: '100vh' }}>
      <Canvas shadows gl={{ antialias: true, alpha: false }}>
        <PerspectiveCamera makeDefault position={[0, 8, 12]} fov={50} />

        <color attach="background" args={['#0a0a0a']} />

        <ambientLight intensity={0.3} />
        <directionalLight
          position={[5, 10, 5]}
          intensity={1.5}
          castShadow
          shadow-mapSize={[2048, 2048]}
        />
        <directionalLight position={[-5, 5, -5]} intensity={0.5} />
        <spotLight position={[0, 15, 0]} angle={0.3} intensity={1} penumbra={1} castShadow />

        <SC6000M />

        <ContactShadows
          position={[0, 0, 0]}
          opacity={0.5}
          scale={20}
          blur={2}
          far={10}
        />

        <Environment preset="studio" />

        <OrbitControls
          enablePan={false}
          minDistance={8}
          maxDistance={25}
          minPolarAngle={0}
          maxPolarAngle={Math.PI / 2}
          target={[0, 2, 0]}
        />
      </Canvas>

      <div style={{
        position: 'absolute',
        bottom: '30px',
        left: '50%',
        transform: 'translateX(-50%)',
        color: '#fff',
        fontSize: '14px',
        textAlign: 'center',
        fontFamily: 'monospace',
        textShadow: '0 2px 10px rgba(0,0,0,0.8)',
        pointerEvents: 'none'
      }}>
        <div style={{ fontSize: '24px', fontWeight: 'bold', marginBottom: '5px' }}>DENON DJ SC6000M PRIME</div>
        <div style={{ opacity: 0.7 }}>Professional DJ Media Player | Drag to rotate</div>
      </div>
    </div>
  )
}
