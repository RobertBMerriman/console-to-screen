import { describe, expect, it } from 'vitest'

import { fitPpi, maxPpi } from '@/lib/drawScale'
import { widthInches } from '@/lib/scaling'

describe('fitPpi', () => {
  it('fits the widest screen into the available width', () => {
    expect(fitPpi(300, 6)).toBe(50)
  })

  it('never draws larger than the CSS inch', () => {
    expect(fitPpi(2000, 6)).toBe(maxPpi)
  })

  it('leaves the scale alone when there is nothing to fit', () => {
    expect(fitPpi(300, 0)).toBeUndefined()
    expect(fitPpi(0, 6)).toBeUndefined()
    expect(fitPpi(-10, 6)).toBeUndefined()
  })

  it('keeps every screen in proportion at one scale', () => {
    const ppi = fitPpi(300, 6)!

    expect(6 * ppi).toBe(300)
    expect(3 * ppi).toBe(150)
  })

  it('leaves a screen at full size when it exactly fits', () => {
    expect(fitPpi(2.8 * maxPpi, 2.8)).toBe(maxPpi)
  })

  it('shrinks a screen one pixel too wide', () => {
    expect(fitPpi(2.8 * maxPpi - 1, 2.8)).toBeLessThan(maxPpi)
  })

  it('shrinks each screen by its own width, not the widest on the page', () => {
    const available = 343

    expect(fitPpi(available, 2.8)).toBe(maxPpi)
    expect(fitPpi(available, 5.936)).toBeCloseTo(57.78, 2)
  })
})

describe('widthInches', () => {
  it('measures the width of a 16:9 screen from its diagonal', () => {
    expect(widthInches({ resX: 1920, resY: 1080, sizeInches: 7 })).toBeCloseTo(6.1015, 3)
  })

  it('measures a 4:3 screen', () => {
    expect(widthInches({ resX: 640, resY: 480, sizeInches: 5 })).toBe(4)
  })

  it('treats a square screen as its diagonal over root two', () => {
    expect(widthInches({ resX: 720, resY: 720, sizeInches: 4 })).toBeCloseTo(4 / Math.SQRT2, 6)
  })
})
