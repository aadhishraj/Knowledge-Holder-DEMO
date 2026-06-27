'use client'

import { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'

/* ─────────────────────────────────────────────────────────────
   Drifting smoke particles — hero section only.
   Low count, very low opacity so text stays readable.
───────────────────────────────────────────────────────────── */
function SmokeParticles({ count = 60 }: { count?: number }) {
  const mesh = useRef<THREE.Points>(null)

  // Each particle gets a random starting position + a drift speed
  const { positions, speeds } = useMemo(() => {
    const pos    = new Float32Array(count * 3)
    const speeds = new Float32Array(count)
    for (let i = 0; i < count; i++) {
      pos[i * 3]     = (Math.random() - 0.5) * 16   // x  — spread wide
      pos[i * 3 + 1] = (Math.random() - 0.5) * 10   // y
      pos[i * 3 + 2] = (Math.random() - 0.5) * 4    // z  — shallow depth
      speeds[i]       = 0.04 + Math.random() * 0.06  // unique drift speed
    }
    return { positions: pos, speeds }
  }, [count])

  // Store original Y positions so we can oscillate from them
  const origY = useMemo(() => {
    const arr = new Float32Array(count)
    for (let i = 0; i < count; i++) arr[i] = positions[i * 3 + 1]
    return arr
  }, [positions, count])

  useFrame(({ clock }) => {
    if (!mesh.current) return
    const t = clock.getElapsedTime()
    // Slow whole-cloud rotation
    mesh.current.rotation.y = t * 0.018
    mesh.current.rotation.x = Math.sin(t * 0.012) * 0.06

    // Per-particle vertical drift
    const pos = mesh.current.geometry.attributes.position
    for (let i = 0; i < count; i++) {
      pos.setY(i, origY[i] + Math.sin(t * speeds[i] + i) * 0.35)
    }
    pos.needsUpdate = true
  })

  return (
    <points ref={mesh}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          array={positions}
          count={count}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.055}
        color="#c8622e"
        transparent
        opacity={0.18}          /* low — keeps text crisp */
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  )
}

/* Slow-spinning wireframe sphere — accent element, right side */
function WireframeSphere() {
  const mesh = useRef<THREE.Mesh>(null)

  useFrame(({ clock }) => {
    if (!mesh.current) return
    const t = clock.getElapsedTime()
    mesh.current.position.y = Math.sin(t * 0.35) * 0.28
    mesh.current.rotation.z = t * 0.09
    mesh.current.rotation.y = t * 0.055
  })

  return (
    <mesh ref={mesh} position={[3.4, 0.2, -2.8]}>
      <sphereGeometry args={[1.35, 26, 26]} />
      <meshStandardMaterial
        color="#c8622e"
        emissive="#c8622e"
        emissiveIntensity={0.12}
        transparent
        opacity={0.07}          /* barely visible — decorative only */
        wireframe
        depthWrite={false}
      />
    </mesh>
  )
}

/* ─────────────────────────────────────────────────────────────
   Exported canvas — rendered ONLY inside Hero section.
   The parent div has  overflow:hidden + isolation:isolate
   so WebGL context is strictly contained there.
───────────────────────────────────────────────────────────── */
export default function HeroCanvas() {
  return (
    <Canvas
      style={{ width: '100%', height: '100%', display: 'block' }}
      camera={{ position: [0, 0, 6], fov: 58 }}
      gl={{ antialias: true, alpha: true }}
      dpr={[1, 1.5]}
    >
      <ambientLight intensity={0.4} />
      <pointLight position={[4, 4, 4]} intensity={0.6} color="#e8845a" />
      <SmokeParticles count={60} />
      <WireframeSphere />
    </Canvas>
  )
}

