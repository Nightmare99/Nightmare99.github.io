import * as THREE from 'three'
import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { SCENE_NODES } from '@/lib/sceneGraph'
import { useScrollStore } from '@/lib/scrollStore'

/**
 * Drives the camera along a smooth Catmull-Rom spline through the node
 * graph, keyed to document scroll progress (0..1). A small mouse-parallax
 * offset is layered on top so the scene still feels alive when idle.
 */
export function CameraRig() {
  const { camera, mouse } = useThree()
  const lookTarget = useRef(new THREE.Vector3())
  const currentPos = useRef(new THREE.Vector3(0, 0, 6))
  const currentLook = useRef(new THREE.Vector3(0, 0, 0))

  const curve = useMemo(() => {
    const points = SCENE_NODES.map((n) => new THREE.Vector3(...n.position))
    return new THREE.CatmullRomCurve3(points, false, 'catmullrom', 0.4)
  }, [])

  useFrame(() => {
    const progress = THREE.MathUtils.clamp(useScrollStore.getState().progress, 0, 1)

    // Camera trails slightly behind the "current" node so upcoming nodes are visible ahead.
    const camT = THREE.MathUtils.clamp(progress, 0, 0.985)
    const lookT = THREE.MathUtils.clamp(progress + 0.06, 0, 1)

    const splinePos = curve.getPointAt(camT)
    const splineLook = curve.getPointAt(lookT)

    // Offset the camera slightly off-axis so nodes are seen in 3/4 view, not head-on.
    const lateral = Math.sin(progress * Math.PI * 2) * 1.4
    const targetPos = new THREE.Vector3(
      splinePos.x + lateral,
      splinePos.y + 0.6,
      splinePos.z + 6.5
    )

    lookTarget.current.copy(splineLook)

    currentPos.current.lerp(targetPos, 0.045)
    currentLook.current.lerp(lookTarget.current, 0.06)

    // Subtle mouse parallax, dampened.
    const parallaxX = mouse.x * 0.5
    const parallaxY = mouse.y * 0.3

    camera.position.set(
      currentPos.current.x + parallaxX,
      currentPos.current.y + parallaxY,
      currentPos.current.z
    )
    camera.lookAt(currentLook.current)
  })

  return null
}
