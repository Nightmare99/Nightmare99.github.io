import * as THREE from 'three'
import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import { SCENE_NODES } from '@/lib/sceneGraph'
import { useScrollStore } from '@/lib/scrollStore'

function Node({ node, index }: { node: (typeof SCENE_NODES)[number]; index: number }) {
  const coreRef = useRef<THREE.Mesh>(null)
  const wireRef = useRef<THREE.Mesh>(null)
  const ringRef = useRef<THREE.Mesh>(null)
  const color = useMemo(() => new THREE.Color(node.color), [node.color])

  useFrame((state) => {
    const t = state.clock.elapsedTime
    const isActive = useScrollStore.getState().activeSection === node.id

    if (coreRef.current) {
      coreRef.current.rotation.y = t * 0.15 + index
      coreRef.current.rotation.x = t * 0.08
      const targetScale = isActive ? 1.15 : 1
      coreRef.current.scale.lerp(
        new THREE.Vector3(targetScale, targetScale, targetScale),
        0.05
      )
    }
    if (wireRef.current) {
      wireRef.current.rotation.y = -t * 0.1 + index
    }
    if (ringRef.current) {
      const pulse = isActive ? 1 + Math.sin(t * 2.4) * 0.06 : 1
      ringRef.current.scale.setScalar(pulse)
      const mat = ringRef.current.material as THREE.MeshBasicMaterial
      mat.opacity = isActive ? 0.5 + Math.sin(t * 2.4) * 0.15 : 0.15
    }
  })

  return (
    <group position={node.position}>
      <mesh ref={coreRef}>
        <icosahedronGeometry args={[node.radius, 1]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={0.6}
          roughness={0.25}
          metalness={0.4}
          flatShading
        />
      </mesh>
      <mesh ref={wireRef} scale={1.35}>
        <icosahedronGeometry args={[node.radius, 1]} />
        <meshBasicMaterial color={color} wireframe transparent opacity={0.25} />
      </mesh>
      <mesh ref={ringRef} rotation={[Math.PI / 2, 0, 0]}>
        <ringGeometry args={[node.radius * 1.8, node.radius * 1.86, 48]} />
        <meshBasicMaterial color={color} transparent opacity={0.15} side={THREE.DoubleSide} />
      </mesh>
      <pointLight color={color} intensity={2.2} distance={9} decay={2} />
    </group>
  )
}

export function SceneNodes() {
  return (
    <group>
      {SCENE_NODES.map((node, i) => (
        <Node key={node.id} node={node} index={i} />
      ))}
    </group>
  )
}
