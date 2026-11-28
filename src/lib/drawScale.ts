import { useEffect, useRef, useState } from 'react'

/** Drawing larger than the CSS `in` unit is left to the zoom control. */
export const maxPpi = 96

/**
 * Pixels per inch that fits a screen into the available width, or undefined
 * when there is nothing to fit.
 */
export function fitPpi(availableWidth: number, screenInches: number) {
  if (availableWidth <= 0 || screenInches <= 0) return undefined

  const fitted = availableWidth / screenInches

  // Dividing by the width it was drawn at lands a hair under, which would read as scaled down
  return fitted >= maxPpi * (1 - 1e-12) ? maxPpi : fitted
}

/**
 * Draws a screen at full size, shrinking only the ones too wide for the
 * viewport. `scaledDown` marks a screen that no longer matches the others.
 */
export function useFitToWidth(screenInches: number) {
  const ref = useRef<HTMLDivElement>(null)
  const [scaledDown, setScaledDown] = useState(false)

  useEffect(() => {
    const node = ref.current
    if (!node) return

    const apply = () => {
      const ppi = fitPpi(node.clientWidth, screenInches)
      if (ppi === undefined) return

      const value = `${ppi}px`
      if (node.style.getPropertyValue('--ppi') !== value) node.style.setProperty('--ppi', value)

      setScaledDown(ppi < maxPpi)
    }

    apply()

    const observer = new ResizeObserver(apply)
    observer.observe(node)

    return () => observer.disconnect()
  }, [screenInches])

  return { ref, scaledDown }
}
