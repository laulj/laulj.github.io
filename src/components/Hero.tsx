import { useEffect, useMemo, useState, type FC } from "react"
import { CONTACT, HERO, PROFILE, RESUMES } from "@/data/resume"
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion"
import { goldenSpiral } from "@/lib/spiral"

interface Pulse {
    x: number
    y: number
    /** Alternates so the class name changes and the CSS animation restarts. */
    flip: boolean
}

/**
 * The only decoration on the page: a brass golden-angle spiral behind the hero.
 * Every 3 to 6 seconds a random dot "settles", but only while the hero is on
 * screen and the tab is visible, and never under reduced motion.
 */
const Spiral: FC = () => {
    const dots = useMemo(() => goldenSpiral(), [])
    const reducedMotion = usePrefersReducedMotion()
    const [pulse, setPulse] = useState<Pulse | null>(null)

    useEffect(() => {
        if (reducedMotion) return
        let timer: number
        const tick = () => {
            if (!document.hidden && window.scrollY < 700) {
                const dot = dots[Math.floor(Math.random() * dots.length)]
                setPulse((previous) => ({ x: dot.x, y: dot.y, flip: !previous?.flip }))
            }
            timer = window.setTimeout(tick, 3000 + Math.random() * 3000)
        }
        timer = window.setTimeout(tick, 1800)
        return () => window.clearTimeout(timer)
    }, [dots, reducedMotion])

    return (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
            {dots.map((dot, index) => (
                <span key={index} className="sdot" style={{ left: `calc(72% + ${dot.x}px)`, top: `calc(50% + ${dot.y}px)`, opacity: dot.opacity }} />
            ))}
            {pulse && (
                <span
                    className={`dotlit ${pulse.flip ? "pa" : "pb"}`}
                    style={{ left: `calc(72% + ${pulse.x}px)`, top: `calc(50% + ${pulse.y}px)` }}
                />
            )}
        </div>
    )
}

const LINKS = [
    { label: "GitHub", href: CONTACT.github },
    { label: "LinkedIn", href: CONTACT.linkedin },
    { label: "HackenProof", href: CONTACT.hackenproof },
]

export const Hero: FC = () => (
    <section id="top" className="relative mx-auto flex max-w-[1160px] flex-wrap items-center gap-12 px-6 pt-16 pb-16 sm:pt-[88px]">
        <Spiral />

        <div className="enter relative z-[1] flex min-w-0 flex-[999_1_560px] flex-col gap-6">
            <p className="inline-flex items-center gap-2 self-start rounded-full bg-chip px-3 py-1.5 text-sm font-medium text-ink-soft">
                <span aria-hidden="true" className="size-2 rounded-full bg-ink-soft" />
                {HERO.status}
            </p>
            <div className="flex flex-col gap-3.5">
                <h1 className="text-[clamp(3rem,9vw,5rem)] leading-none font-medium tracking-[-0.045em]">{HERO.name}</h1>
                <p className="max-w-[640px] text-[clamp(1.375rem,3vw,1.875rem)] leading-[1.25] tracking-[-0.02em] text-ink">{HERO.headline}</p>
            </div>
            <p className="max-w-[620px] text-lg leading-relaxed sm:text-[19px]">{HERO.blurb}</p>
            <div className="mt-2 flex flex-wrap gap-3">
                <a href="#work" className="btn rounded-full bg-ink-soft px-6 py-[15px] text-[15px] font-semibold text-white hover:text-white">
                    See selected work
                </a>
                <a
                    href={RESUMES.dev.href}
                    className="btn rounded-full border border-line-strong px-[22px] py-[14px] text-[15px] font-semibold text-ink hover:text-ink"
                >
                    {RESUMES.dev.label}
                </a>
            </div>
            <div className="mt-1 flex flex-wrap gap-5 text-sm font-medium">
                {LINKS.map((link) => (
                    <a key={link.label} className="ul" href={link.href} target="_blank" rel="noreferrer">
                        {link.label}
                    </a>
                ))}
            </div>
        </div>

        <aside
            aria-label="Profile"
            className="enter-late relative z-[1] max-w-[380px] flex-[1_1_320px] rounded-2xl border border-line bg-card px-6 py-2"
        >
            <dl>
                {PROFILE.map((row) => (
                    <div key={row.label} className="flex flex-col gap-1 border-b border-line-soft py-4 last:border-b-0">
                        <dt className="text-xs font-medium tracking-[0.06em] text-brass uppercase">{row.label}</dt>
                        <dd className="text-[15px] leading-normal text-ink">{row.value}</dd>
                    </div>
                ))}
            </dl>
        </aside>
    </section>
)
