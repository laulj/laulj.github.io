import { useEffect, useState, type FC } from "react"

const NAV_SECTIONS = [
    { id: "work", label: "Work" },
    { id: "security", label: "Security" },
    { id: "experience", label: "Experience" },
    { id: "about", label: "About" },
    { id: "contact", label: "Contact" },
]

const IDS = NAV_SECTIONS.map((section) => section.id)

/** Marks whichever section currently holds the middle band of the viewport. */
const useActiveSection = (ids: string[]): string | null => {
    const [active, setActive] = useState<string | null>(null)

    useEffect(() => {
        const visible = new Set<string>()
        const observer = new IntersectionObserver(
            (entries) => {
                for (const entry of entries) {
                    if (entry.isIntersecting) visible.add(entry.target.id)
                    else visible.delete(entry.target.id)
                }
                setActive(ids.find((id) => visible.has(id)) ?? null)
            },
            { rootMargin: "-45% 0px -50% 0px" },
        )
        for (const id of ids) {
            const element = document.getElementById(id)
            if (element) observer.observe(element)
        }
        return () => observer.disconnect()
    }, [ids])

    return active
}

// Not sticky on purpose: the page is short enough to scroll back up, and a bar
// that follows the reader competes with the content for attention.
export const Nav: FC = () => {
    const active = useActiveSection(IDS)

    return (
        <header className="border-b border-line">
            <nav aria-label="Sections" className="mx-auto flex max-w-[1160px] flex-wrap items-center gap-x-8 gap-y-3 px-6 py-[18px]">
                <div className="seg mr-auto max-w-full overflow-x-auto text-sm font-medium whitespace-nowrap">
                    {NAV_SECTIONS.map((section) => (
                        <a key={section.id} href={`#${section.id}`} aria-current={active === section.id ? "true" : undefined}>
                            {section.label}
                        </a>
                    ))}
                </div>
                <a
                    href="#contact"
                    className="btn hidden rounded-[10px] bg-ink px-[18px] py-[11px] text-sm font-semibold text-white hover:text-white sm:inline-flex"
                >
                    Get in touch
                </a>
            </nav>
        </header>
    )
}
