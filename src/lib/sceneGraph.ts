import type { SectionId } from '@/lib/scrollStore'

/**
 * Static topology for the "Live System Map" — the persistent WebGL scene that
 * the camera travels through as the user scrolls. Each node corresponds to a
 * section of the page; the graph reads like a distributed system's service
 * map, which mirrors the subject (a distributed-systems/full-stack engineer).
 *
 * Positions are hand-tuned world-space coordinates (not derived from data)
 * so the camera path reads intentionally. Content *inside* each node's flyby
 * (counts, labels) is still driven by live Firebase data — see SceneDataContext.
 */
export interface SceneNode {
  id: SectionId
  label: string
  sublabel: string
  position: [number, number, number]
  color: string
  radius: number
}

export const SCENE_NODES: SceneNode[] = [
  {
    id: 'home',
    label: 'origin',
    sublabel: 'entrypoint',
    position: [0, 0, 0],
    color: '#5EEAD4',
    radius: 1.1,
  },
  {
    id: 'experience',
    label: 'runtime',
    sublabel: 'work history',
    position: [-3.2, -0.6, -14],
    color: '#7C9CFF',
    radius: 0.85,
  },
  {
    id: 'projects',
    label: 'services',
    sublabel: 'shipped systems',
    position: [3.4, 0.8, -28],
    color: '#FFB454',
    radius: 0.95,
  },
  {
    id: 'skills',
    label: 'registry',
    sublabel: 'stack & tools',
    position: [-3.6, 0.4, -42],
    color: '#B9A2FF',
    radius: 0.9,
  },
  {
    id: 'education',
    label: 'build-log',
    sublabel: 'academic history',
    position: [3.2, -0.5, -56],
    color: '#5EEAD4',
    radius: 0.75,
  },
  {
    id: 'achievements',
    label: 'events',
    sublabel: 'milestones fired',
    position: [-2.8, 0.7, -70],
    color: '#FF6B81',
    radius: 0.8,
  },
  {
    id: 'contact',
    label: 'ingress',
    sublabel: 'open a connection',
    position: [0, 0, -84],
    color: '#7C9CFF',
    radius: 1.1,
  },
]

/** Total scroll-space depth of the camera path, used to map scroll progress -> world Z. */
export const SCENE_DEPTH = Math.abs(SCENE_NODES[SCENE_NODES.length - 1].position[2]) + 14
