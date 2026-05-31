import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import { Float, MeshDistortMaterial } from '@react-three/drei'

function FloatingShape({ position, geometry, color, speed = 1, distort = 0.3 }) {
  const meshRef = useRef()

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.elapsedTime * 0.2 * speed
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.15 * speed
    }
  })

  return (
    <Float speed={speed * 1.5} rotationIntensity={0.5} floatIntensity={1.5}>
      <mesh ref={meshRef} position={position}>
        {geometry}
        <MeshDistortMaterial
          color={color}
          metalness={0.8}
          roughness={0.2}
          distort={distort}
          speed={2}
        />
      </mesh>
    </Float>
  )
}

function Particles({ count = 50 }) {
  const points = useMemo(() => {
    const positions = []
    for (let i = 0; i < count; i++) {
      positions.push(
        (Math.random() - 0.5) * 15,
        (Math.random() - 0.5) * 15,
        (Math.random() - 0.5) * 10
      )
    }
    return new Float32Array(positions)
  }, [count])

  const pointsRef = useRef()

  useFrame((state) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y = state.clock.elapsedTime * 0.02
      pointsRef.current.rotation.x = state.clock.elapsedTime * 0.01
    }
  })

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={points}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.03}
        color="#a78bfa"
        transparent
        opacity={0.6}
        sizeAttenuation
      />
    </points>
  )
}

function Scene3D() {
  return (
    <>
      <ambientLight intensity={0.3} />
      <directionalLight position={[5, 5, 5]} intensity={0.5} color="#a78bfa" />
      <pointLight position={[-3, 2, 4]} intensity={0.8} color="#38bdf8" />
      <pointLight position={[3, -2, -4]} intensity={0.5} color="#7c3aed" />

      <FloatingShape
        position={[-2.5, 1, -1]}
        geometry={<icosahedronGeometry args={[1, 1]} />}
        color="#7c3aed"
        speed={0.8}
        distort={0.4}
      />

      <FloatingShape
        position={[2.5, -0.5, 0]}
        geometry={<torusKnotGeometry args={[0.6, 0.2, 128, 32]} />}
        color="#38bdf8"
        speed={1.2}
        distort={0.2}
      />

      <FloatingShape
        position={[0, 1.5, -2]}
        geometry={<octahedronGeometry args={[0.8]} />}
        color="#a78bfa"
        speed={1}
        distort={0.3}
      />

      <FloatingShape
        position={[-1, -1.5, 1]}
        geometry={<dodecahedronGeometry args={[0.6]} />}
        color="#6d28d9"
        speed={0.6}
        distort={0.5}
      />

      <FloatingShape
        position={[1.5, 2, -3]}
        geometry={<tetrahedronGeometry args={[0.5]} />}
        color="#0ea5e9"
        speed={1.4}
        distort={0.2}
      />

      <Particles count={80} />
    </>
  )
}

export default Scene3D
