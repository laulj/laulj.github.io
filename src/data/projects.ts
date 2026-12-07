export interface Link {
    label: string
    href: string
}

/** A featured card: text-led, with one key figure in place of a screenshot. */
export interface FeaturedProject {
    name: string
    /** What kind of work this is, shown as the brass label. */
    tag: string
    status: string
    figure: { value: string; label: string }
    blurb: string
    stack: string[]
    cta: Link
    /** Expectations a reader needs before following the link. */
    note?: string
    secondary?: Link
}

export interface SecurityItem {
    name: string
    blurb: string
    cta: Link
}

export interface MoreProject {
    name: string
    blurb: string
    href?: string
}

export const FEATURED: FeaturedProject[] = [
    {
        name: "Efeng Spine Healing Center",
        tag: "Client website",
        status: "In production",
        figure: { value: "3", label: "languages, with Malay newly added" },
        blurb: "A clinic site in Shah Alam, built in 2023 and rebuilt in 2026 as a prerendered app in three languages, with accessibility checks on every page and Lighthouse budgets in CI.",
        stack: ["React Router 7", "Vite", "TypeScript", "Tailwind CSS 4", "Netlify"],
        cta: { label: "Visit efengspine.com", href: "https://efengspine.com" },
    },
    {
        name: "TheFi",
        tag: "DeFi product",
        status: "Live",
        figure: { value: "6", label: "chains routed for swaps" },
        blurb: "A DeFi aggregator that routes swaps, deposits and loans to the best available rate: swaps across six chains, lending and earning across Aave V3, Spark, Compound V3, Morpho and Lista.",
        stack: ["TypeScript", "React", "Hono", "Docker", "LI.FI", "Aave V3"],
        cta: { label: "Open app.thefi.dev", href: "https://app.thefi.dev" },
    },
    {
        name: "Mobile Car Wash Operations Platform",
        tag: "Client system",
        status: "In production",
        figure: { value: "Oct 2026", label: "in production since" },
        blurb: "Admin and staff platform for a Malaysian mobile car wash business: customers, prepaid packages, dispatch, invoicing with LHDN MyInvois, and analytics. Live since October 2026 with error monitoring and a rehearsed restore.",
        stack: ["Django", "Python", "TypeScript", "AWS", "Sentry"],
        cta: { label: "Walkthrough on request", href: "#contact" },
    },
    {
        name: "TradeOps Nexus",
        tag: "Trading platform",
        status: "Live demo",
        figure: { value: "9", label: "exchanges integrated" },
        blurb: "Self-hosted arbitrage dashboard that consolidates spot, futures and funding PnL from nine venues into one ledger, backed by 124 backend tests and a documented OpenAPI surface.",
        stack: ["React 19", "Express", "SQLite", "Vitest"],
        cta: { label: "Try the demo", href: "https://tradeops-nexus.onrender.com" },
        note: "Demo login: userDemo / demo123",
        secondary: { label: "Source", href: "https://github.com/laulj/tradeops-nexus" },
    },
]

export const SECURITY: SecurityItem[] = [
    {
        name: "Theseus",
        blurb: "An autonomous security-assessment system for authorised engagements. Four specialised agents do the work, and independent judges score each finding before it reaches a report.",
        cta: { label: "Details on request", href: "#contact" },
    },
    {
        name: "Audit reports",
        blurb: "An independent Uniswap V3 review, an on-chain exploit analysis and four course audits, published in full.",
        cta: { label: "Read the reports", href: "https://github.com/laulj/audit-reports" },
    },
    {
        name: "dUSD Stablecoin",
        blurb: "Over-collateralised stablecoin with a liquidation engine. 98.45% line and 100% function coverage on the shipped contracts.",
        cta: { label: "View source", href: "https://github.com/laulj/dUSD-stablecoin" },
    },
]

export const MORE: MoreProject[] = [
    {
        name: "Bitara AI search visibility",
        blurb: "GEO engagement for bitara.co: cited in 19 of 36 Gemini answers after the fix, up from 0.",
        href: "https://bitara.co",
    },
    {
        name: "SGAO",
        blurb: "The measurement pipeline behind it: tracks how ChatGPT, Gemini and AI Overviews describe a client.",
    },
    {
        name: "Malaysian fintech toolkits",
        blurb: "A Go kit for LHDN MyInvois e-invoicing and a headless Fiuu payment service.",
    },
    {
        name: "Agent tooling",
        blurb: "Aristeca and agent-bus: memory and messaging for several AI coding agents on one codebase.",
    },
    {
        name: "CCCR container code recognition",
        blurb: "PaddleOCR system behind my IEEE paper: about 90% accuracy, 58 FPS on one GPU.",
        href: "https://github.com/laulj/CCCR",
    },
    {
        name: "Merkle Airdrop",
        blurb: "Gas-efficient token distribution with Merkle proofs and signature checks.",
        href: "https://github.com/laulj/merkle-airdrop",
    },
    {
        name: "CS50 coursework",
        blurb: "A Django crypto portfolio tracker and a React running log.",
        href: "https://github.com/laulj/portfolio",
    },
]
