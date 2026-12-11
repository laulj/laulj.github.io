/**
 * The site's single source of truth for who, what and where, kept deliberately
 * boring and declarative. Projects live in projects.ts.
 *
 * The rule this file exists to enforce: no number is rendered without a stated
 * source and a date. The page keeps the figures short, but each one still links
 * to where it can be checked, and provenance.test.ts fails the build if a
 * shipped figure is missing either half.
 *
 * Four kinds of provenance are allowed, in descending order of strength:
 *  - code        derived from a public repository, at a known path.
 *  - command     reproducible by running a documented command.
 *  - publication a third party published it (IEEE, a public repo count).
 *  - live        a running product a reader can open.
 */

export type Provenance =
    | { kind: "code"; ref: string; url: string }
    | { kind: "command"; ref: string; url?: string }
    | { kind: "publication"; ref: string; url: string }
    | { kind: "live"; ref: string; url: string }

export interface Metric {
    /** Pre-formatted for display: the value is part of the claim. */
    value: string
    label: string
    /** When this was last true. */
    asOf: string
    provenance: Provenance
}

export const CONTACT = {
    email: "lok.jing.lau.80@gmail.com",
    github: "https://github.com/laulj",
    linkedin: "https://www.linkedin.com/in/laulj80/",
    hackenproof: "https://hackenproof.com/hackers/laulj80",
}

export const HERO = {
    name: "Lau Lok Jing",
    status: "Open to full-stack and smart contract security roles",
    headline: "Full-stack engineer and smart contract auditor. I ship systems that hold up in production.",
    blurb: "I build trading, DeFi and business systems in TypeScript and React, and review Solidity as a smart contract auditor. Based in Kuala Lumpur, working with clients in Malaysia and remotely.",
}

/** The facts panel beside the headline. Text-led on purpose: there is no headshot. */
export const PROFILE: { label: string; value: string }[] = [
    { label: "Based in", value: "Kuala Lumpur, Malaysia. Working with clients locally and remotely." },
    { label: "Builds", value: "TypeScript, React, Django and Go systems that run in production." },
    { label: "Audits", value: "Solidity with Foundry and Slither. Reports published where terms allow." },
    { label: "Background", value: "B.Eng. Electrical and Electronics, TARUMT. IEEE published." },
]

/** One resume per kind of role, rather than one compromise document. */
export const RESUMES = {
    dev: { href: "/Junior_Developer_Lau_Lok_Jing.pdf", label: "Download resume" },
    security: { href: "/Web3_Developer_Lau_Lok_Jing.pdf", label: "Security resume (PDF)" },
}

/** The strip under the hero. Each card links to where its number can be checked. */
export const KEY_FIGURES: Metric[] = [
    {
        value: "4",
        label: "products live in production, two for paying clients",
        asOf: "2026-12",
        provenance: {
            kind: "live",
            ref: "efengspine.com, app.thefi.dev, the car wash platform (since 2026-10-01) and the TradeOps Nexus demo",
            url: "#work",
        },
    },
    {
        value: "98%",
        label: "line coverage on shipped Solidity (dUSD)",
        asOf: "2026-09",
        provenance: {
            kind: "command",
            ref: "forge coverage on 2026-09-15: 98.45% lines, 100% functions",
            url: "https://github.com/laulj/dUSD-stablecoin",
        },
    },
    {
        value: "6",
        label: "audit reports published in full",
        asOf: "2026-12",
        provenance: {
            kind: "publication",
            ref: "PDFs in the audit-reports repository",
            url: "https://github.com/laulj/audit-reports",
        },
    },
    {
        value: "IEEE",
        label: "published research, 2024",
        asOf: "2024-07",
        provenance: {
            kind: "publication",
            ref: "Modelling Studies of Automatic Container Code Recognition System for Real Time Implementation, IEEE, 6 Jul 2024 (Xplore 10607358)",
            url: "https://ieeexplore.ieee.org/document/10607358",
        },
    },
]

export interface Role {
    when: string
    role: string
    detail: string
    link?: { label: string; href: string }
}

export const EXPERIENCE: Role[] = [
    {
        when: "2023 – now",
        role: "Freelance full-stack engineer",
        detail: "Client work for Efeng Spine Healing Center, a mobile car wash business and Bitara.",
    },
    {
        when: "2025 – now",
        role: "Smart contract auditor",
        detail: "Independent and competitive audits, including 0xMarkets. Active on HackenProof.",
        link: { label: "HackenProof profile", href: "https://hackenproof.com/hackers/laulj80" },
    },
    {
        when: "2024",
        role: "Published researcher, IEEE",
        detail: "Modelling Studies of Automatic Container Code Recognition System for Real Time Implementation (July 2024): an end-to-end system running at 31.72 fps with 89.20% accuracy, built on CCCR.",
        link: { label: "Read the paper", href: "https://ieeexplore.ieee.org/document/10607358" },
    },
    {
        when: "2017 – 2022",
        role: "B.Eng. Electrical & Electronics, TARUMT",
        detail: "With Honours, GPA 3.65 / 4.0. Accredited by the Engineering Accreditation Council and the Board of Engineers Malaysia.",
        // TARUMT issues this as a blockchain-anchored certificate, so a reader can verify it.
        link: { label: "Degree certificate (PDF)", href: "/EEBachelorDegCertificate.pdf" },
    },
]

export const ABOUT =
    "I trained as an electrical and electronics engineer, then moved into software through trading systems. Today I split my time between building production apps for clients and reviewing smart contracts, and each makes me better at the other."

export const SKILLS: string[] = [
    "TypeScript",
    "React 19",
    "Node.js",
    "SQLite",
    "Tailwind CSS",
    "Solidity",
    "Foundry",
    "Slither",
    "Aderyn",
    "Fuzzing",
    "Python",
    "Django",
    "Go",
    "Docker",
    "GitHub Actions",
]

export interface Credential {
    title: string
    issuer: string
    when: string
    /** A verifiable record where the issuer provides one. */
    url?: string
}

/** From Lau's LinkedIn record (Dec 2026), newest first. Cyfrin links open the public achievement page. */
export const CREDENTIALS: Credential[] = [
    {
        title: "Smart Contract Security",
        issuer: "Cyfrin Updraft",
        when: "Jun 2026",
        url: "https://profiles.cyfrin.io/u/lokjing80/achievements/security",
    },
    {
        title: "Advanced Foundry",
        issuer: "Cyfrin Updraft",
        when: "Apr 2026",
        url: "https://profiles.cyfrin.io/u/lokjing80/achievements/advanced-foundry",
    },
    {
        title: "Foundry Fundamentals",
        issuer: "Cyfrin Updraft",
        when: "Jan 2026",
        url: "https://profiles.cyfrin.io/u/lokjing80/achievements/foundry",
    },
    {
        title: "Solidity Smart Contract Development",
        issuer: "Cyfrin Updraft",
        when: "Jul 2025",
        url: "https://profiles.cyfrin.io/u/lokjing80/achievements/solidity",
    },
    {
        title: "Blockchain Basics",
        issuer: "Cyfrin Updraft",
        when: "May 2025",
        url: "https://profiles.cyfrin.io/u/lokjing80/achievements/blockchain-basics",
    },
    {
        title: "Ethereum Developer Bootcamp",
        issuer: "Alchemy University",
        when: "2023",
    },
    {
        title: "CS50's Web Programming with Python and JavaScript",
        issuer: "HarvardX",
        when: "Apr 2023",
        url: "https://certificates.cs50.io/a6fe673a-4dd0-4ce3-97d7-6d6c16f582c5.pdf?size=A4",
    },
    {
        title: "CS50's Introduction to Computer Science",
        issuer: "HarvardX",
        when: "Apr 2023",
        url: "https://courses.edx.org/certificates/d3d6c984cc294d3b8efaa040aa16a39f",
    },
]

/**
 * Pending: deliberately not rendered. Kept in the file so the gap stays visible
 * in review. These are claims an earlier site made that could not be reproduced
 * from any public source. Move one into KEY_FIGURES only once it has a real
 * asOf and a source.
 */
export const PENDING_METRICS: { value: string; label: string; asOf: ""; todo: string }[] = [
    { value: "~39.4k", label: "settled legs", asOf: "", todo: "re-derive from the ledger query, then stamp the date" },
    { value: "$30k", label: "annual revenue", asOf: "", todo: "no source found; a settled ledger total is not revenue" },
]
