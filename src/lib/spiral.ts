export interface SpiralDot {
    x: number
    y: number
    /** Fades towards the rim so the spiral dissolves rather than ends. */
    opacity: number
}

const GOLDEN_ANGLE = Math.PI * (3 - Math.sqrt(5))

/**
 * A Vogel spiral: dot n sits at radius c * sqrt(n) and angle n * golden angle,
 * which packs dots evenly with no visible rings or spokes.
 */
export const goldenSpiral = (count = 320, spacing = 15, baseOpacity = 0.42): SpiralDot[] =>
    Array.from({ length: count }, (_, index) => {
        const n = index + 1
        const radius = spacing * Math.sqrt(n)
        const angle = n * GOLDEN_ANGLE
        return {
            x: +(radius * Math.cos(angle)).toFixed(1),
            y: +(radius * Math.sin(angle)).toFixed(1),
            opacity: +(baseOpacity * (1 - (0.8 * n) / count)).toFixed(2),
        }
    })
