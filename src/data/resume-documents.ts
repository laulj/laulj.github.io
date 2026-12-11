/**
 * The two downloadable resumes, as data. `pnpm resumes` renders them to the PDFs
 * under public/ (see scripts/resumes/). Edit the words here, then rebuild.
 *
 * Same rule as the site: a figure goes in only if resume.ts or projects.ts can
 * back it. The unsourced revenue and settled-legs claims stay out, and so does
 * any severity count from the 0xMarkets audit, whose terms keep it private.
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
        { label: "laulj.github.io", href: "https://laulj.github.io" },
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
    link: { label: "Degree certificate", href: "https://laulj.github.io/EEBachelorDegCertificate.pdf" },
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

const CLIENT_WORK: Entry = {
    title: "Freelance Full-Stack Engineer",
    org: "Self-employed",
    where: "Kuala Lumpur",
    when: "Mar 2023 – Present",
    bullets: [
        "Built the operations platform a Malaysian mobile car wash business runs on: customers, prepaid packages, staff dispatch, invoicing through LHDN MyInvois e-invoicing, and analytics. In production since October 2026, with Sentry error monitoring and a rehearsed database restore.",
        "Rebuilt efengspine.com for Efeng Spine Healing Center as a prerendered React Router 7 app: 81 pages in English, Chinese and Malay, with accessibility checks on every page and Lighthouse budgets enforced in CI. I built the first version in 2023 with React and Ant Design.",
        "Took bitara.co from zero to 19 of 36 tracked Gemini answers citing it, using SGAO, a pipeline I built to measure how ChatGPT, Gemini and Google AI Overviews describe a client.",
        "Wrote Go toolkits for Malaysian fintech: a kit for LHDN MyInvois e-invoicing and a headless Fiuu payment service.",
    ],
    stack: ["Django", "Python", "TypeScript", "React Router 7", "Go", "AWS", "Sentry", "Netlify"],
}

const TRADING_AND_DEFI: Entry = {
    title: "Software Engineer, Trading and DeFi Systems",
    org: "Self-employed",
    where: "Kuala Lumpur",
    when: "Jun 2024 – Present",
    bullets: [
        "Built TradeOps Nexus, a self-hosted arbitrage platform that pulls spot, futures and funding PnL from nine exchanges over REST and WebSocket into one ledger. React 19 dashboard on an Express and SQLite API, with 124 backend tests and a documented OpenAPI surface.",
        "Shipped TheFi (app.thefi.dev), a DeFi aggregator that routes each swap, deposit and loan to the best available rate: swaps across six chains through LI.FI, lending and yield across Aave V3, Spark, Compound V3, Morpho and Lista.",
        "Handled cross-chain bridging, balance queries and transaction submission with ethers.js, and ran a dedicated blockchain node to remove rate limits, bringing on-chain queries down to about 100 ms.",
    ],
    stack: ["TypeScript", "React 19", "Node.js", "Express", "Hono", "SQLite", "ethers.js", "Docker"],
}

const AUDITING: Entry = {
    title: "Smart Contract Auditor",
    org: "Independent and competitive",
    where: "Remote",
    when: "2025 – Present",
    bullets: [
        "Reviewed 0xMarkets, an FX and crypto perpetuals DEX on Bittensor, in a live competitive audit: precision loss and state handling across the accounting and settlement paths, using Slither, Foundry fuzzing and manual review. Findings were reported privately, as the terms require.",
        "Published an independent review of Uniswap V3 covering flash-loan reentrancy paths, multi-hop swap integrity and the security cost of its gas optimisations, alongside an on-chain exploit analysis and four course audits.",
        "Active bug hunter on HackenProof and Sherlock.",
    ],
    stack: ["Solidity", "Foundry", "Slither", "Manual review"],
    link: { label: "Audit reports", href: "https://github.com/laulj/audit-reports" },
}

const DUSD: Entry = {
    title: "dUSD Stablecoin",
    when: "Feb – Mar 2026",
    lede: "Over-collateralised stablecoin with a liquidation engine that keeps the protocol solvent under price shocks. Unit, fuzz and stateful invariant tests reach 98.45% line and 100% function coverage on the shipped contracts.",
    stack: ["Solidity", "Foundry", "Chainlink", "OpenZeppelin"],
    link: { label: "Source", href: "https://github.com/laulj/dUSD-stablecoin" },
}

const THESEUS: Entry = {
    title: "Theseus",
    lede: "Autonomous security assessment for authorised engagements. Four specialised agents carry out the assessment, and independent judges score every finding before it reaches the report.",
}

const CCCR: Entry = {
    title: "CCCR Container Code Recognition",
    lede: "The PaddleOCR system behind the IEEE paper, packaged with Docker and a desktop GUI: about 90% accuracy at 58 FPS on one GPU.",
    stack: ["Python", "PaddleOCR", "Docker"],
    link: { label: "Source", href: "https://github.com/laulj/CCCR" },
}

// ── The two documents ────────────────────────────────────────────────────────

export const FULL_STACK: ResumeDocument = {
    file: RESUMES.dev.href.slice(1),
    title: "Full-Stack Engineer",
    summary:
        "Full-stack engineer who ships production systems in TypeScript, React, Django and Go. Four products are live today, two of them for paying clients: a car wash operations platform, a trilingual clinic site, a DeFi aggregator and a nine-exchange trading platform. Trained as an electrical engineer with an IEEE-published computer vision system, and audits smart contracts, which shapes how I test my own code.",
    experience: [CLIENT_WORK, TRADING_AND_DEFI, { ...AUDITING, bullets: AUDITING.bullets?.slice(0, 2) }],
    projects: [
        {
            title: "Agent tooling",
            lede: "Aristeca and agent-bus: shared memory and messaging that let several AI coding agents work on one codebase without stepping on each other.",
        },
        CCCR,
        { ...DUSD, stack: ["Solidity", "Foundry"] },
        {
            title: "CS50 coursework",
            when: "2023",
            lede: "A Django crypto portfolio tracker on the CoinGecko and Binance APIs, and a React running log with charts and a training calendar.",
            stack: ["Django", "React", "SQLite"],
            link: { label: "Source", href: "https://github.com/laulj/portfolio" },
        },
    ],
    skills: [
        { group: "Languages", items: ["TypeScript", "JavaScript", "Python", "Go", "SQL", "Solidity"] },
        { group: "Frontend", items: ["React 19", "React Router 7", "Vite", "Tailwind CSS", "TanStack Query", "Ant Design"] },
        { group: "Backend", items: ["Node.js", "Express", "Hono", "Django REST Framework", "SQLite", "REST and WebSocket APIs"] },
        { group: "Delivery", items: ["Docker", "AWS", "GitHub Actions", "Vitest", "Sentry", "Lighthouse CI"] },
    ],
    certificates: [CERTIFICATES.security, CERTIFICATES.solidity, CERTIFICATES.cs50w, CERTIFICATES.cs50x],
}

export const WEB3: ResumeDocument = {
    file: RESUMES.security.href.slice(1),
    title: "Smart Contract Auditor and Web3 Engineer",
    summary:
        "Smart contract auditor and Web3 engineer. I review Solidity with Foundry, Slither and line-by-line manual review, and publish reports in full where terms allow. I also ship DeFi in production, so I read code the way an integrator will use it and an attacker will abuse it. Guiding principle: security before productivity.",
    experience: [AUDITING, TRADING_AND_DEFI, { ...CLIENT_WORK, bullets: CLIENT_WORK.bullets?.slice(0, 2), stack: undefined }],
    projects: [
        DUSD,
        THESEUS,
        {
            title: "Merkle Airdrop",
            when: "Mar – Apr 2026",
            lede: "Token distribution that verifies claims with Merkle proofs and EIP-712 signatures, so a relayer can pay the gas. Stateful invariant tests check that no address claims twice and the allocation is never exceeded.",
            stack: ["Solidity", "Foundry"],
            link: { label: "Source", href: "https://github.com/laulj/merkle-airdrop" },
        },
        CCCR,
    ],
    skills: [
        { group: "Smart contracts", items: ["Solidity", "Foundry", "OpenZeppelin", "Chainlink", "ERC-20", "ERC-4626"] },
        {
            group: "Security",
            items: ["Manual review", "Slither", "Aderyn", "Stateful invariant fuzzing", "Formal verification", "Proof-of-concept exploits"],
        },
        { group: "DeFi", items: ["ethers.js", "LI.FI", "Aave V3", "Compound V3", "Morpho", "Uniswap V3"] },
        { group: "Engineering", items: ["TypeScript", "React", "Node.js", "Python", "Go", "Docker"] },
    ],
    certificates: [
        CERTIFICATES.security,
        CERTIFICATES.advancedFoundry,
        CERTIFICATES.foundry,
        CERTIFICATES.solidity,
        CERTIFICATES.blockchainBasics,
        CERTIFICATES.alchemy,
        CERTIFICATES.cs50x,
    ],
}

export const RESUME_DOCUMENTS = [FULL_STACK, WEB3]
