import { useEffect, useState } from 'react'

export function useCarousel(count: number) {
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    if (count < 2 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const timer = window.setInterval(() => setCurrent((value) => (value + 1) % count), 4500)
    return () => window.clearInterval(timer)
  }, [count])

  return { current, setCurrent }
}
