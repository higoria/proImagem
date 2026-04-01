import { useRef, Suspense } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, Environment } from '@react-three/drei'
import { MeshDistortMaterial } from '@react-three/drei'

function MedicalOrb() {
  const outerRef = useRef()
  const innerRef = useRef()
  const ringRef1 = useRef()
  const ringRef2 = useRef()

  useFrame((state) => {
    const t = state.clock.getElapsedTime()
    if (outerRef.current) {
      outerRef.current.rotation.y = t * 0.15
      outerRef.current.rotation.x = Math.sin(t * 0.1) * 0.1
    }
    if (innerRef.current) {
      innerRef.current.rotation.y = -t * 0.3
    }
    if (ringRef1.current) {
      ringRef1.current.rotation.z = t * 0.4
      ringRef1.current.rotation.x = Math.PI / 2 + Math.sin(t * 0.2) * 0.2
    }
    if (ringRef2.current) {
      ringRef2.current.rotation.z = -t * 0.25
      ringRef2.current.rotation.y = t * 0.15
    }
  })

  return (
    <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.8}>
      <group>
        {/* Outer distorted sphere — warm cream */}
        <mesh ref={outerRef}>
          <sphereGeometry args={[1.4, 64, 64]} />
          <MeshDistortMaterial
            color="#C9A06A"
            transparent
            opacity={0.18}
            distort={0.3}
            speed={2}
            roughness={0.1}
            metalness={0.3}
          />
        </mesh>

        {/* Inner solid core — warm white */}
        <mesh ref={innerRef}>
          <sphereGeometry args={[0.85, 64, 64]} />
          <meshStandardMaterial
            color="#FFFCF5"
            transparent
            opacity={0.55}
            roughness={0.05}
            metalness={0.2}
            envMapIntensity={1.5}
          />
        </mesh>

        {/* Glowing center — warm caramel */}
        <mesh>
          <sphereGeometry args={[0.5, 32, 32]} />
          <meshStandardMaterial
            color="#C9A06A"
            transparent
            opacity={0.85}
            roughness={0.05}
            metalness={0.3}
            emissive="#D4B080"
            emissiveIntensity={0.4}
          />
        </mesh>

        {/* Ring 1 — light brown */}
        <mesh ref={ringRef1} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[1.2, 0.018, 16, 100]} />
          <meshStandardMaterial
            color="#B08B62"
            transparent
            opacity={0.6}
            roughness={0.1}
            metalness={0.5}
            emissive="#C9A06A"
            emissiveIntensity={0.2}
          />
        </mesh>

        {/* Ring 2 — lighter */}
        <mesh ref={ringRef2} rotation={[Math.PI / 4, 0, Math.PI / 4]}>
          <torusGeometry args={[1.6, 0.012, 16, 100]} />
          <meshStandardMaterial
            color="#D4C4A8"
            transparent
            opacity={0.35}
            roughness={0.1}
            metalness={0.3}
          />
        </mesh>

        {/* Outer ring — very subtle */}
        <mesh rotation={[Math.PI / 3, Math.PI / 6, 0]}>
          <torusGeometry args={[2, 0.008, 16, 100]} />
          <meshStandardMaterial
            color="#8B6B47"
            transparent
            opacity={0.12}
            roughness={0}
            metalness={0.5}
          />
        </mesh>

        {/* Particle dots — warm */}
        {Array.from({ length: 8 }).map((_, i) => {
          const angle = (i / 8) * Math.PI * 2
          const radius = 1.8
          return (
            <mesh
              key={i}
              position={[
                Math.cos(angle) * radius,
                Math.sin(i * 0.7) * 0.4,
                Math.sin(angle) * radius,
              ]}
            >
              <sphereGeometry args={[0.03, 8, 8]} />
              <meshStandardMaterial
                color="#C9A06A"
                emissive="#C9A06A"
                emissiveIntensity={0.8}
              />
            </mesh>
          )
        })}
      </group>
    </Float>
  )
}

export default function HeroScene() {
  return (
    <div className="w-full h-full">
      <Canvas
        camera={{ position: [0, 0, 5], fov: 45 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        dpr={[1, 1.5]}
      >
        <ambientLight intensity={0.8} color="#FFF8F0" />
        <pointLight position={[10, 10, 10]} intensity={1.2} color="#D4B080" />
        <pointLight position={[-10, -10, -10]} intensity={0.4} color="#C9A06A" />
        <pointLight position={[0, 0, 5]} intensity={0.6} color="#FFFFFF" />
        <Suspense fallback={null}>
          <MedicalOrb />
          <Environment preset="apartment" />
        </Suspense>
      </Canvas>
    </div>
  )
}
