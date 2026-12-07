import { Hero } from "@/components/Hero"
import { Nav } from "@/components/Nav"
import { About, Contact, Experience, KeyFigures, More, Security, Work } from "@/components/Sections"

export const App = () => (
    <>
        <a
            href="#work"
            className="sr-only rounded-md bg-ink px-3 py-2 text-white focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 hover:text-white"
        >
            Skip to work
        </a>
        <Nav />
        <main>
            <Hero />
            <KeyFigures />
            <Work />
            <Security />
            <More />
            <Experience />
            <About />
            <Contact />
        </main>
    </>
)
