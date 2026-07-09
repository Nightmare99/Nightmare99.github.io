import * as THREE from 'three'
import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { SCENE_NODES } from '@/lib/sceneGraph'

/**
 * Animated request packets that travel along the edges connecting nodes,
 * like distributed traces flowing between services. Rendered as an
 * InstancedMesh for performance.
 */
export function PacketStream() {
  const count = SCENE_NODES.length - 1
  const packetsPerEdge = 3
  const total = count * packetsPerEdge
  const meshRef = useRef<THREE.InstancedMesh>(null)
  const dummy = useMemo(() => new THREE.Object3D(), [])

  const edges = useMemo(() => {
    const list: { from: THREE.Vector3; to: THREE.Vector3; color: THREE.Color }[] = []
    for (let i = 0; i < SCENE_NODES.length - 1; i++) {
      list.push({
        from: new THREE.Vector3(...SCENE_NODES[i].position),
        to: new THREE.Vector3(...SCENE_NODES[i + 1].position),
        color: new THREE.Color(SCENE_NODES[i + 1].color),
      })
    }
    return list
  }, [])

  const offsets = useMemo(
    () => Array.from({ length: total }, () => Math.random()),
    [total]
  )
  const speeds = useMemo(
    () => Array.from({ length: total }, () => 0.06 + Math.random() * 0.05),
    [total]
  )

  useFrame((state) => {
    const mesh = meshRef.current
    if (!mesh) return
    const t = state.clock.elapsedTime

    let idx = 0
    for (let e = 0; e < edges.length; e++) {
      const { from, to } = edges[e]
      for (let p = 0; p < packetsPerEdge; p++) {
        const progress = (t * speeds[idx] + offsets[idx]) % 1
        dummy.position.lerpVectors(from, to, progress)
        const scale = 0.06 * (1 - Math.abs(progress - 0.5) * 0.6)
        dummy.scale.setScalar(scale)
        dummy.updateMatrix()
        mesh.setMatrixAt(idx, dummy.matrix)
        mesh.setColorAt(idx, edges[e].color)
        idx++
      }
    }
    mesh.instanceMatrix.needsUpdate = true
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true
  })

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, total]}>
      <sphereGeometry args={[1, 8, 8]} />
      <meshBasicMaterial toneMapped={false} />
    </instancedMesh>
  )
}
