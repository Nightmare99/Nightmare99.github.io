import { useEffect, useState } from 'react'

// Render bundled content immediately, including on unconfigured local previews.
export function usePortfolioData<T>(load: () => Promise<T | null>, fallback: T): T {
  const [value, setValue] = useState(fallback)

  useEffect(() => {
    if (!import.meta.env.VITE_FIREBASE_PROJECT_ID) return
    let active = true
    load().then(data => {
      if (active && data && (!Array.isArray(data) || data.length)) setValue(data)
    })
    return () => { active = false }
  }, [load])

  return value
}
