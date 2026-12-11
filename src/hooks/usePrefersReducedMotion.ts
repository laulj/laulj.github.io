import { useEffect, useState } from "react"

const QUERY = "(prefers-reduced-motion: reduce)"

/**
 * Whether the reader has asked their OS for less motion.
 *
 * Used to keep the hero spiral's pulse timer from running at all. The CSS
 * `prefers-reduced-motion` block in index.css handles every other animation.
 */
export const usePrefersReducedMotion = (): boolean => {
    const [reduced, setReduced] = useState(() => window.matchMedia(QUERY).matches)

    useEffect(() => {
        const media = window.matchMedia(QUERY)
        const onChange = () => setReduced(media.matches)
        media.addEventListener("change", onChange)
        return () => media.removeEventListener("change", onChange)
    }, [])

    return reduced
}
