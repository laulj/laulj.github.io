import { describe, expect, it } from "vitest"
import { goldenSpiral } from "./spiral"

describe("goldenSpiral", () => {
    it("returns the requested number of dots, fading outwards", () => {
        const dots = goldenSpiral(100)
        expect(dots).toHaveLength(100)
        expect(dots[0].opacity).toBeGreaterThan(dots[99].opacity)
        expect(dots[99].opacity).toBeGreaterThan(0)
    })

    it("grows the radius with the square root of the index", () => {
        const [first, , , fourth] = goldenSpiral(4, 10)
        expect(Math.hypot(first.x, first.y)).toBeCloseTo(10, 0)
        expect(Math.hypot(fourth.x, fourth.y)).toBeCloseTo(20, 0)
    })
})
