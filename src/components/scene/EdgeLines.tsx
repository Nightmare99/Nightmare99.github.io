import * as THREE from 'three'
import { useMemo } from 'react'
import { Line } from '@react-three/drei'
import { SCENE_NODES } from '@/lib/sceneGraph'

/**
 * Static connective tissue of the graph: faint lines between adjacent nodes,
 * like a service dependency diagram.
 */
export function EdgeLines() {
  const segments = useMemo(() => {
    const list: { points: [THREE.Vector3, THREE.Vector3]; color: string }[] = []
    for (let i = 0; i < SCENE_NODES.length - 1; i++) {
      list.push({
        points: [
          new THREE.Vector3(...SCENE_NODES[i].position),
          new THREE.Vector3(...SCENE_NODES[i + 1].position),
        ],
        color: SCENE_NODES[i + 1].color,
      })
    }
    return list
  }, [])

  return (
    <group>
      {segments.map((seg, i) => (
        <Line
          key={i}
          points={seg.points}
          color={seg.color}
          transparent
          opacity={0.18}
          lineWidth={1}
        />
      ))}
    </group>
  )
}
