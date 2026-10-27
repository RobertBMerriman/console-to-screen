import { useEffect, useRef } from 'react'

export const maxPpi = 96

export function fitPpi(availableWidth: number, widestInches: number) {
  if (availableWidth <= 0 || widestInches <= 0) return undefined

  return Math.min(availableWidth / widestInches, maxPpi)
}

export function useFitToWidth(widestInches: number) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const node = ref.current
    if (!node) return

    const apply = () => {
      const ppi = fitPpi(node.clientWidth, widestInches)
      if (ppi === undefined) return

      const value = `${ppi}px`
      if (node.style.getPropertyValue('--ppi') !== value) node.style.setProperty('--ppi', value)
    }

    apply()

    const observer = new ResizeObserver(apply)
    observer.observe(node)

    return () => observer.disconnect()
  }, [widestInches])

  return ref
}
