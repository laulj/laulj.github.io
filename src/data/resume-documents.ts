/**
 * The two downloadable resumes, as data. `pnpm resumes` renders them to the PDFs
 * under public/ (see scripts/resumes/). Edit the words here, then rebuild.
 *
 * Same rule as the site: a figure goes in only if resume.ts or projects.ts can
 * back it, or if a note beside it says where it was counted. The unsourced
 * revenue and settled-legs claims stay out, and so does any severity count from
 * the 0xMarkets audit, whose terms keep it private.
 *
 * Imports carry .ts extensions so Node can run this file directly.
 */
import { CONTACT, RESUMES } from "./resume.ts"

export interface Link {
    label: string
    href: string
}

export interface Entry {
    title: string
    /** Employer, client or issuer. */
    org?: string
    where?: string
    when?: string
    /** One line under the title, before the bullets. */
    lede?: string
    bullets?: string[]
    stack?: string[]
    link?: Link
}

export interface SkillGroup {
    group: string
    items: string[]
}

export interface ResumeDocument {
    /** File name under public/, which the site and the deploy smoke check link to. */
    file: string
    title: string
    summary: string
    experience: Entry[]
    projects: Entry[]
    skills: SkillGroup[]
    certificates: Entry[]
}

export const PERSON = {
    name: "Lau Lok Jing",
    location: "Kuala Lumpur, Malaysia",
    phone: "+60 17-970 1529",
    email: CONTACT.email,
    links: [
        { label: "laulokjing.com", href: "https://laulokjing.com" },
        { label: "github.com/laulj", href: CONTACT.github },
        { label: "linkedin.com/in/laulj80", href: CONTACT.linkedin },
    ] as Link[],
    languages: ["English (native)", "Mandarin (fluent)", "Cantonese (basic)", "Malay (basic)"],
}

export const EDUCATION: Entry = {
    title: "B.Eng. (Hons) Electrical and Electronics Engineering",
    org: "TAR UMT",
    where: "Kuala Lumpur",
    when: "Sep 2017 – Jun 2022",
    lede: "Tunku Abdul Rahman University of Management and Technology. GPA 3.65 / 4.0.",
    link: { label: "Degree certificate", href: "https://laulokjing.com/EEBachelorDegCertificate.pdf" },
}

export const PUBLICATION: Entry = {
    title: "Modelling Studies of Automatic Container Code Recognition System for Real Time Implementation",
    org: "IEEE",
    when: "Jul 2024",
    lede: "An end-to-end container code recognition system that runs in real time at 31.72 frames per second with 89.20% end-to-end accuracy. I curated and preprocessed the full dataset and trained the models in TensorFlow.",
    link: { label: "Read the paper", href: "https://ieeexplore.ieee.org/document/10607358" },
}

/** Every certificate, newest first. Each resume picks the ones that fit its role. Source: Lau's LinkedIn export, Dec 2026. */
const cyfrin = (title: string, when: string, slug: string): Entry => ({
    title,
    org: "Cyfrin Updraft",
    when,
    link: { label: "Credential", href: `https://profiles.cyfrin.io/u/lokjing80/achievements/${slug}` },
})

export const CERTIFICATES = {
    security: cyfrin("Smart Contract Security", "Jun 2026", "security"),
    advancedFoundry: cyfrin("Advanced Foundry", "Apr 2026", "advanced-foundry"),
    foundry: cyfrin("Foundry Fundamentals", "Jan 2026", "foundry"),
    solidity: cyfrin("Solidity Smart Contract Development", "Jul 2025", "solidity"),
    blockchainBasics: cyfrin("Blockchain Basics", "May 2025", "blockchain-basics"),
    alchemy: { title: "Ethereum Developer Bootcamp", org: "Alchemy University", when: "Aug 2023" } as Entry,
    cs50w: {
        title: "CS50's Web Programming with Python and JavaScript",
        org: "HarvardX",
        when: "Apr 2023",
        link: { label: "Credential", href: "https://certificates.cs50.io/a6fe673a-4dd0-4ce3-97d7-6d6c16f582c5.pdf?size=A4" },
    } as Entry,
    cs50x: {
        title: "CS50's Introduction to Computer Science",
        org: "HarvardX",
        when: "Apr 2023",
        link: { label: "Credential", href: "https://courses.edx.org/certificates/d3d6c984cc294d3b8efaa040aa16a39f" },
    } as Entry,
}

// ── Shared entries, worded once ──────────────────────────────────────────────

// Tests of the car wash platform: 1,526 in the backend and 209 in the frontend, counted on 2026-10-07.
const CLIENT_WORK: Entry = {
    title: "Freelance Full-Stack Engineer",
    org: "Self-employed",
    where: "Kuala Lumpur",
    when: "Mar 2023 – Present",
    bullets: [
        "Built the operations platform a Malaysian mobile car wash business runs on: customers, prepaid packages, staff dispatch, invoicing and analytics. In production since October 2026, with more than 1,700 automated tests, Sentry error monitoring and a rehearsed database restore. LHDN MyInvois e-invoicing is built in, not yet switched on.",
        "Rebuilt [efengspine.com](https://efengspine.com) for Efeng Spine Healing Center as a prerendered React Router 7 app: 81 pages in English, Chinese and Malay, with accessibility checks on every page and Lighthouse budgets enforced in CI. I built the first version in 2023 with React and Ant Design.",
        "Got bitara.co, a blockchain company's site, cited in 19 of 36 answers that Google's Gemini gives about its field, up from none. Measured with SGAO, a pipeline I built to see how ChatGPT, Gemini and Google AI Overviews describe a client.",
        "Wrote Go toolkits for Malaysian fintech: a kit for LHDN MyInvois e-invoicing and a headless Fiuu payment service.",
    ],
    stack: ["Django", "Python", "PostgreSQL", "TypeScript", "React Router 7", "Go", "AWS", "Sentry", "Netlify"],
}

const THEFI =
    "Shipped TheFi ([thefi.dev](https://thefi.dev)), a DeFi aggregator that finds the best rate for each swap, deposit and loan and never holds the user's funds: swaps across six chains through LI.FI and KyberSwap, lending across Aave V3, Spark, Compound V3, Morpho and Lista. The browser checks every transaction against a built-in list of trusted contracts before the user signs."
// 3,020 tests on its main branch, counted on 2026-12-27.
const ARCORVUS =
    "Building Arcorvus, a trading platform in Rust that buys on one exchange and sells on another, for several accounts in one process. It writes each input to a journal before acting, so any trade can be replayed to the identical result. In testing, with about 3,000 automated tests."
const STARTRACE =
    "Built StarTrace, forensics for blockchain exploits: from an address on Ethereum or BNB Chain it follows the money payment by payment and draws the trail as a graph. One Rust engine serves both a CLI and an API. Access on request."
const BRIDGING =
    "Before Arcorvus, handled cross-chain bridging, balance queries and transaction submission in an earlier TypeScript arbitrage engine, with ethers.js and a dedicated blockchain node to stay clear of rate limits."

const TRADING_AND_DEFI: Entry = {
    title: "Software Engineer, Trading and DeFi Systems",
    org: "Self-employed",
    where: "Kuala Lumpur",
    when: "Jun 2024 – Present",
    bullets: [THEFI, ARCORVUS, STARTRACE, BRIDGING],
    stack: ["TypeScript", "React 19", "Rust", "PostgreSQL", "Node.js", "Hono", "ethers.js", "Docker"],
}

const AUDITING: Entry = {
    title: "Smart Contract Auditor",
    org: "Independent and competitive",
    where: "Remote",
    when: "2025 – Present",
    bullets: [
        "Reviewed 0xMarkets, an FX and crypto perpetuals DEX on Bittensor, in a live competitive audit: precision loss and state handling across the accounting and settlement paths, using Slither, Foundry fuzzing and manual review. Findings were reported privately, as the terms require.",
        "Published an independent review of Uniswap V3's core and periphery contracts, with each finding reproduced in Foundry: flash-loan reentrancy paths, multi-hop swap integrity, and what the gas optimisations cost in security. Also published: an on-chain exploit analysis and four course audits.",
        "Active bug hunter on [HackenProof](https://hackenproof.com/hackers/laulj80) and Sherlock.",
    ],
    stack: ["Solidity", "Foundry", "Slither", "Manual review"],
    link: { label: "Audit reports", href: "https://github.com/laulj/audit-reports" },
}

// The 200%, the two collaterals and the course are as its README has them.
const DUSD: Entry = {
    title: "dUSD Stablecoin",
    when: "Feb – Mar 2026",
    lede: "Over-collateralised stablecoin: every position needs 200% collateral in WETH or WBTC, and anyone can liquidate one that falls below. Based on an exercise in Cyfrin's Foundry course. Unit, fuzz and stateful invariant tests cover 98.45% of its lines and every function.",
    stack: ["Solidity", "Foundry", "Chainlink", "OpenZeppelin"],
    link: { label: "Source", href: "https://github.com/laulj/dUSD-stablecoin" },
}

const THESEUS: Entry = {
    title: "Theseus",
    when: "2026 – Present",
    lede: "AI agents that look for security holes in a system, with its owner's permission. Four specialised agents work on one target, and two AI judges rule on every finding independently before it goes into the report. Access on request.",
    stack: ["Python", "React", "AWS"],
    link: { label: "Website", href: "https://theseus.red" },
}

const ARISTECA: Entry = {
    title: "Aristeca",
    when: "2026 – Present",
    lede: "A shared, lasting memory for AI agents. A skill, a solved problem or a rule is written down once, and any agent can search for it and use it, whether it runs in Claude or in Codex. With it I run several coding agents on my own systems: I set the architecture and the rules, and approve what ships.",
    stack: ["TypeScript", "PostgreSQL", "React"],
}

/** Both began in 2023 as CS50 projects. Tests, as their repositories have them on 2026-12-27: 120 and 49, browser tests included. */
const PUBLIC_APPS: Entry = {
    title: "Portfolio Tracker and Running Log",
    when: "2023, rebuilt 2026",
    lede: "Two web apps whose code you can read: one shows what your crypto cost and what it is worth now, the other keeps the distance, time and laps of every run. Both began as CS50 projects. Tests in a real browser, at desktop and phone size, run on every pull request. [github.com/laulj/portfolio](https://github.com/laulj/portfolio) and [github.com/laulj/runningLog-App](https://github.com/laulj/runningLog-App)",
    stack: ["Django", "React", "TypeScript", "Playwright", "Docker"],
}

// ── The two documents ────────────────────────────────────────────────────────

export const FULL_STACK: ResumeDocument = {
    file: RESUMES.dev.href.slice(1),
    title: "Full-Stack Engineer",
    summary:
        "I build software that moves money, then I try to break it. I work across the stack in TypeScript, React, Rust, Python and Go. Three products are live today, two of them for paying clients: a car wash operations platform, a clinic site in three languages, and TheFi, a DeFi aggregator of my own. I also audit smart contracts, which shapes how I test my own code. Trained as an electrical engineer, with an IEEE paper on computer vision.",
    experience: [CLIENT_WORK, TRADING_AND_DEFI, { ...AUDITING, bullets: AUDITING.bullets?.slice(0, 2) }],
    projects: [THESEUS, ARISTECA, PUBLIC_APPS, { ...DUSD, stack: ["Solidity", "Foundry"] }],
    skills: [
        { group: "Languages", items: ["TypeScript", "JavaScript", "Rust", "Python", "Go", "SQL", "Solidity"] },
        { group: "Frontend", items: ["React 19", "React Router 7", "Vite", "Tailwind CSS", "TanStack Query", "Ant Design"] },
        { group: "Backend", items: ["Node.js", "Hono", "Express", "Django REST Framework", "PostgreSQL", "REST and WebSocket APIs"] },
        { group: "Delivery", items: ["Docker", "AWS", "Cloudflare", "GitHub Actions", "Vitest", "Sentry", "Lighthouse CI"] },
    ],
    certificates: [CERTIFICATES.security, CERTIFICATES.solidity, CERTIFICATES.cs50w, CERTIFICATES.cs50x],
}

export const WEB3: ResumeDocument = {
    file: RESUMES.security.href.slice(1),
    title: "Smart Contract Auditor and Web3 Engineer",
    summary:
        "Smart contract auditor and Web3 engineer. I review Solidity with Foundry, Slither and line-by-line manual review, and publish reports in full where terms allow. I also ship DeFi in production, so I read code the way an integrator will use it and an attacker will abuse it. I build tools for it too: Theseus looks for holes, StarTrace follows the stolen money.",
    experience: [
        AUDITING,
        { ...TRADING_AND_DEFI, bullets: [THEFI, STARTRACE, ARCORVUS, BRIDGING] },
        { ...CLIENT_WORK, bullets: CLIENT_WORK.bullets?.slice(0, 2), stack: undefined },
    ],
    projects: [
        DUSD,
        THESEUS,
        {
            title: "Merkle Airdrop",
            when: "Mar – Apr 2026",
            lede: "Token distribution that verifies claims with Merkle proofs and EIP-712 signatures, so a relayer can pay the gas. Based on an exercise in Cyfrin's Foundry course, which I extended: stateful invariant tests check that no address claims twice and the allocation is never exceeded.",
            stack: ["Solidity", "Foundry"],
            link: { label: "Source", href: "https://github.com/laulj/merkle-airdrop" },
        },
        ARISTECA,
    ],
    skills: [
        { group: "Smart contracts", items: ["Solidity", "Foundry", "OpenZeppelin", "Chainlink", "ERC-20", "ERC-4626"] },
        {
            group: "Security",
            items: ["Manual review", "Slither", "Aderyn", "Stateful invariant fuzzing", "Proof-of-concept exploits"],
        },
        { group: "DeFi", items: ["ethers.js", "LI.FI", "Aave V3", "Compound V3", "Morpho", "Uniswap V3"] },
        { group: "Engineering", items: ["TypeScript", "React", "Node.js", "Rust", "Python", "PostgreSQL", "Docker"] },
    ],
    certificates: [
        CERTIFICATES.security,
        CERTIFICATES.advancedFoundry,
        CERTIFICATES.foundry,
        CERTIFICATES.solidity,
        CERTIFICATES.alchemy,
        CERTIFICATES.cs50x,
    ],
}

export const RESUME_DOCUMENTS = [FULL_STACK, WEB3]
