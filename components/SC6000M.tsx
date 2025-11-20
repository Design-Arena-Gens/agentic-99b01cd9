'use client'

import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import { RoundedBox, Cylinder, Text } from '@react-three/drei'
import * as THREE from 'three'

export function SC6000M() {
  const jogWheelRef = useRef<THREE.Group>(null)

  useFrame((state) => {
    if (jogWheelRef.current) {
      jogWheelRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.3) * 0.1
    }
  })

  const screenMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#1a1a2e',
        emissive: '#0066ff',
        emissiveIntensity: 0.6,
        metalness: 0.8,
        roughness: 0.2,
      }),
    []
  )

  const blackPlasticMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#1a1a1a',
        metalness: 0.1,
        roughness: 0.7,
      }),
    []
  )

  const metalMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#2a2a2a',
        metalness: 0.9,
        roughness: 0.1,
      }),
    []
  )

  const brushedMetalMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#404040',
        metalness: 0.95,
        roughness: 0.3,
      }),
    []
  )

  const buttonMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#ff0066',
        emissive: '#ff0066',
        emissiveIntensity: 0.5,
        metalness: 0.3,
        roughness: 0.6,
      }),
    []
  )

  const greenButtonMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#00ff88',
        emissive: '#00ff88',
        emissiveIntensity: 0.5,
        metalness: 0.3,
        roughness: 0.6,
      }),
    []
  )

  return (
    <group position={[0, 2, 0]}>
      {/* Main body */}
      <RoundedBox
        args={[12, 0.8, 8]}
        radius={0.05}
        smoothness={4}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial
          color="#0a0a0a"
          metalness={0.2}
          roughness={0.5}
        />
      </RoundedBox>

      {/* Top panel */}
      <RoundedBox
        args={[11.6, 0.3, 7.6]}
        radius={0.03}
        smoothness={4}
        position={[0, 0.55, 0]}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial
          color="#1a1a1a"
          metalness={0.3}
          roughness={0.4}
        />
      </RoundedBox>

      {/* Large Display Screen */}
      <RoundedBox
        args={[6, 3.5, 0.1]}
        radius={0.05}
        position={[-2.5, 2.5, 0]}
        castShadow
      >
        <primitive object={screenMaterial} attach="material" />
      </RoundedBox>

      {/* Screen bezel */}
      <RoundedBox
        args={[6.3, 3.8, 0.15]}
        radius={0.08}
        position={[-2.5, 2.5, -0.08]}
      >
        <primitive object={blackPlasticMaterial} attach="material" />
      </RoundedBox>

      {/* Jog Wheel Assembly */}
      <group ref={jogWheelRef} position={[4.5, 1.2, 0]}>
        {/* Outer ring */}
        <Cylinder
          args={[2.3, 2.3, 0.3, 64]}
          rotation={[Math.PI / 2, 0, 0]}
          castShadow
        >
          <primitive object={brushedMetalMaterial} attach="material" />
        </Cylinder>

        {/* Inner platter */}
        <Cylinder
          args={[1.8, 1.8, 0.35, 64]}
          rotation={[Math.PI / 2, 0, 0]}
          position={[0, 0.03, 0]}
          castShadow
        >
          <meshStandardMaterial
            color="#0a0a0a"
            metalness={0.6}
            roughness={0.3}
          />
        </Cylinder>

        {/* Center cap */}
        <Cylinder
          args={[0.4, 0.4, 0.4, 32]}
          rotation={[Math.PI / 2, 0, 0]}
          position={[0, 0.05, 0]}
        >
          <primitive object={metalMaterial} attach="material" />
        </Cylinder>

        {/* Touch markers on jog wheel */}
        {Array.from({ length: 12 }).map((_, i) => {
          const angle = (i / 12) * Math.PI * 2
          return (
            <mesh
              key={i}
              position={[Math.cos(angle) * 2, 0.16, Math.sin(angle) * 2]}
              rotation={[Math.PI / 2, 0, 0]}
            >
              <cylinderGeometry args={[0.08, 0.08, 0.02, 16]} />
              <meshStandardMaterial
                color="#ff3366"
                emissive="#ff3366"
                emissiveIntensity={0.3}
              />
            </mesh>
          )
        })}
      </group>

      {/* Performance Pads (2x4 grid) */}
      {Array.from({ length: 8 }).map((_, i) => {
        const row = Math.floor(i / 4)
        const col = i % 4
        const colors = ['#ff0066', '#ff6600', '#00ff88', '#0066ff']
        const color = colors[col]

        return (
          <RoundedBox
            key={i}
            args={[0.7, 0.7, 0.15]}
            radius={0.05}
            position={[-2.5 + col * 1, 0.75 + row * 0.95, 3]}
            castShadow
          >
            <meshStandardMaterial
              color={color}
              emissive={color}
              emissiveIntensity={0.4}
              metalness={0.2}
              roughness={0.6}
            />
          </RoundedBox>
        )
      })}

      {/* Transport buttons */}
      {[-1.5, -0.5, 0.5, 1.5].map((x, i) => (
        <mesh
          key={i}
          position={[x, 0.75, 1.5]}
          castShadow
        >
          <cylinderGeometry args={[0.25, 0.25, 0.12, 32]} />
          <primitive object={i === 0 ? buttonMaterial : greenButtonMaterial} attach="material" />
        </mesh>
      ))}

      {/* Fader */}
      <RoundedBox
        args={[0.4, 0.15, 3]}
        radius={0.02}
        position={[1.5, 0.75, -2.5]}
        castShadow
      >
        <primitive object={blackPlasticMaterial} attach="material" />
      </RoundedBox>

      <RoundedBox
        args={[0.6, 0.25, 0.5]}
        radius={0.05}
        position={[1.5, 0.85, -2]}
        castShadow
      >
        <primitive object={brushedMetalMaterial} attach="material" />
      </RoundedBox>

      {/* Rotary encoders */}
      {[-3.5, -2.5, -1.5].map((x, i) => (
        <group key={i} position={[x, 0.85, -3]}>
          <Cylinder
            args={[0.3, 0.3, 0.3, 32]}
            rotation={[Math.PI / 2, 0, 0]}
            castShadow
          >
            <primitive object={metalMaterial} attach="material" />
          </Cylinder>
          <mesh position={[0, 0.16, 0.25]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.05, 0.05, 0.15, 16]} />
            <meshStandardMaterial color="#ffffff" />
          </mesh>
        </group>
      ))}

      {/* Input/Output panel */}
      <RoundedBox
        args={[1.5, 0.6, 0.2]}
        radius={0.02}
        position={[-5.5, 0.75, -3.5]}
        castShadow
      >
        <primitive object={blackPlasticMaterial} attach="material" />
      </RoundedBox>

      {/* USB/SD slots */}
      <RoundedBox
        args={[0.8, 0.15, 0.4]}
        radius={0.02}
        position={[-5.5, 0.75, 3.5]}
        castShadow
      >
        <primitive object={metalMaterial} attach="material" />
      </RoundedBox>

      {/* Logo text */}
      <Text
        position={[4.5, 0.76, -2.5]}
        rotation={[-Math.PI / 2, 0, 0]}
        fontSize={0.3}
        color="#ffffff"
        anchorX="center"
        anchorY="middle"
        font="https://fonts.gstatic.com/s/roboto/v30/KFOmCnqEu92Fr1Me5WZLCzYlKw.ttf"
      >
        SC6000M
      </Text>

      <Text
        position={[4.5, 0.76, -3]}
        rotation={[-Math.PI / 2, 0, 0]}
        fontSize={0.15}
        color="#888888"
        anchorX="center"
        anchorY="middle"
        font="https://fonts.gstatic.com/s/roboto/v30/KFOmCnqEu92Fr1Me5WZLCzYlKw.ttf"
      >
        PRIME
      </Text>

      {/* Additional detail lights */}
      {Array.from({ length: 6 }).map((_, i) => (
        <mesh
          key={i}
          position={[-5 + i * 0.4, 0.76, 1.5]}
        >
          <cylinderGeometry args={[0.05, 0.05, 0.08, 16]} />
          <meshStandardMaterial
            color="#00ff88"
            emissive="#00ff88"
            emissiveIntensity={0.8}
          />
        </mesh>
      ))}

      {/* Rubber feet */}
      {[
        [-5, -0.4, 3.5],
        [-5, -0.4, -3.5],
        [5, -0.4, 3.5],
        [5, -0.4, -3.5],
      ].map((pos, i) => (
        <Cylinder
          key={i}
          args={[0.3, 0.3, 0.2, 32]}
          position={pos as [number, number, number]}
          rotation={[Math.PI / 2, 0, 0]}
        >
          <meshStandardMaterial
            color="#0a0a0a"
            metalness={0}
            roughness={0.9}
          />
        </Cylinder>
      ))}
    </group>
  )
}
