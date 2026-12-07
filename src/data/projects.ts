import type { TrackId } from "./resume"

export interface ProjectLink {
    label: string
    href: string
    /** Shown under the link when the destination needs setting expectations. */
    note?: string
}

export interface Project {
    name: string
    blurb: string
    /** A concrete, checkable detail rather than an adjective. */
    proof?: string
    stack: string[]
    /** Which lens this project is evidence for. */
    tracks: TrackId[]
    links: ProjectLink[]
    /**
     * Featured per lens, so the same project can lead one track and sit mid-list in the
     * other — the full-stack story and the audit story do not share a headline.
     */
    featured?: TrackId[]
}

export const PROJECTS: Project[] = [
    {
        /**
         * The only paid engagement on this page, and the only entry whose evidence
         * is a third party's live site rather than a repository of my own. That makes
         * it the strongest claim here and the easiest one to get wrong: the 2023
         * toolchain named on the resume is not what efengspine.com serves today, so
         * the card describes both states instead of quietly describing one.
         */
        name: "Efeng Spine Healing Center",
        blurb: "A real client's clinic site in Shah Alam — the original 2023 build (Ant Design, React), carried through three releases, then rebuilt in September 2026 as a prerendered app in English and Chinese, with Malay added since as a third language. The rebuild retired Create React App, Ant Design, Bootstrap and React Spring in favour of React Router 7, Vite and Tailwind, because a static site of prerendered pages needed none of them.",
        proof: "In production at efengspine.com: 81 prerendered pages — 27 routes × 3 languages (English, Chinese, Malay) — countable in the published sitemap, with axe accessibility checks on every page and Lighthouse budgets in CI.",
        stack: ["React Router 7", "Vite", "TypeScript", "Tailwind CSS 4", "pnpm", "Netlify"],
        tracks: ["dev"],
        links: [
            {
                label: "Live site",
                href: "https://efengspine.com",
                note: "A client's site, and the source is theirs — private, so there is no repository to read.",
            },
        ],
        featured: ["dev"],
    },
    {
        name: "TheFi",
        blurb: "A live DeFi aggregator that routes swaps, deposits and loans to the best available rate. Swaps run across six chains through LI.FI and KyberSwap; lending and earning cover Aave V3, Spark, Compound V3, Morpho and Lista. Built as a TypeScript monorepo with a Hono API shipped in Docker.",
        proof: "Live at app.thefi.dev. CI runs typecheck, lint, tests, build and a Docker build on every push.",
        stack: ["TypeScript", "React", "Hono", "Docker", "LI.FI", "KyberSwap", "Aave V3", "Morpho"],
        tracks: ["dev"],
        links: [
            {
                label: "Live app",
                href: "https://app.thefi.dev",
                note: "Source is private.",
            },
        ],
        featured: ["dev"],
    },
    {
        name: "Mobile Car Wash Operations Platform",
        blurb: "Admin and staff platform for a Malaysian mobile car wash business: customers, prepaid packages, a dispatch board, invoices and payments, LHDN MyInvois e-invoicing and analytics. A Django API behind a TypeScript single-page app, hosted on AWS.",
        proof: "In production since 2026-10-01 with TLS and HSTS, Sentry error monitoring and a rehearsed database restore; mypy runs in CI.",
        stack: ["Django", "Python", "TypeScript", "AWS", "Sentry", "MyInvois"],
        tracks: ["dev"],
        links: [],
        featured: ["dev"],
    },
    {
        name: "TradeOps Nexus",
        blurb: "Self-hosted arbitrage platform: a React 19 dashboard over an Express + SQLite API that consolidates spot, perpetual-futures and funding-rate PnL from nine venues into one ledger. Includes SQLite WAL tuning, a custom aggregate cache that ingestion writes invalidate, per-user row scoping, and egress accounting.",
        proof: "Nine exchanges integrated into one ledger, a documented OpenAPI surface, and a bundle-size budget that fails CI when exceeded.",
        stack: ["React 19", "Vite", "TypeScript", "Tailwind CSS 4", "GSAP", "Express", "SQLite", "Vitest"],
        tracks: ["dev"],
        links: [
            {
                label: "Live dashboard",
                href: "https://tradeops-nexus.onrender.com",
                note: "Demo login: userDemo / demo123 — a shared sample account with three years of history.",
            },
            { label: "Source", href: "https://github.com/laulj/tradeops-nexus" },
        ],
        featured: ["dev"],
    },
    {
        name: "dUSD Stablecoin",
        blurb: "Over-collateralised stablecoin with a liquidation engine: exogenous and endogenous collateral, Chainlink price feeds, and invariant tests that try to break the solvency accounting.",
        proof: "98.45% line and 100% function coverage on the shipped contracts (forge coverage, 2026-09-15).",
        stack: ["Solidity", "Foundry", "Chainlink", "OpenZeppelin"],
        tracks: ["security", "dev"],
        links: [{ label: "Source", href: "https://github.com/laulj/dUSD-stablecoin" }],
        featured: ["security"],
    },
    {
        name: "Audit Reports",
        blurb: "A public record of my audit work: an independent Uniswap V3 review, an on-chain exploit analysis, and the Cyfrin Updraft course reports (PasswordStore, PuppyRaffle, ThunderLoan, TSwap).",
        proof: "Six published PDFs — the findings are written up rather than summarised.",
        stack: ["Solidity", "Foundry", "Slither"],
        tracks: ["security"],
        links: [{ label: "Reports", href: "https://github.com/laulj/audit-reports" }],
        featured: ["security"],
    },
    {
        name: "Merkle Airdrop",
        blurb: "Gas-efficient token distribution using Merkle proofs and signature verification, so an airdrop costs a root and a per-claim proof instead of on-chain storage.",
        stack: ["Solidity", "Foundry", "Merkle trees"],
        tracks: ["security", "dev"],
        links: [{ label: "Source", href: "https://github.com/laulj/merkle-airdrop" }],
    },
    {
        name: "Theseus",
        blurb: "An autonomous security-assessment system for authorised engagements: four specialised agent seats do the work, and independent judges score each finding before it reaches a report. Runs on EC2 with an operator console.",
        proof: "Over 3,000 commits; CI runs pytest, ruff and mypy.",
        stack: ["Python", "LLM agents", "AWS EC2", "pytest"],
        tracks: ["security"],
        links: [],
        featured: ["security"],
    },
    {
        name: "Bitara — AI Search Visibility",
        blurb: "A generative-engine-optimisation (GEO) engagement for bitara.co: measure how Gemini and other answer engines describe and cite the brand, ship fixes to the site, then re-run the same question set to see what moved.",
        proof: "Cited in 19 of 36 Gemini answers after the fix, up from 0 of 36 before (same question set, October 2026).",
        stack: ["Python", "Gemini", "GEO"],
        tracks: ["dev"],
        links: [{ label: "Client site", href: "https://bitara.co" }],
    },
    {
        name: "SGAO",
        blurb: "The measurement tool behind that kind of work: a pipeline that asks ChatGPT, Gemini and Google AI Overviews about a client and records how they describe and cite it, with before-and-after runs. Ships with a React operator console and a bilingual (EN/ZH) landing site.",
        proof: "792 commits; CI runs the unit tests and web checks.",
        stack: ["Python", "React", "Vite", "TypeScript"],
        tracks: ["dev"],
        links: [],
    },
    {
        name: "Malaysian Fintech Toolkits",
        blurb: "Two self-contained integration kits. e-invoice-kit is a Go binary that works as a CLI or an HTTP service for LHDN MyInvois, with its validation rules kept in a rulebook rather than scattered through code. fiuu-kit is a headless payment service for the Fiuu (MOLPay) gateway: request signing, webhooks, requery, refunds and saved cards, with a frontend kit and a mock gateway for testing.",
        proof: "e-invoice-kit v0.9.1: 35 rules, 12 of them explicitly flagged as interpretations of the LHDN spec.",
        stack: ["Go", "TypeScript", "MyInvois", "Fiuu"],
        tracks: ["dev"],
        links: [],
    },
    {
        name: "Agent Tooling",
        blurb: "Infrastructure for running several AI coding agents on one codebase. Aristeca is a project-management and memory layer (issues, solved notes, procedures) with a console, in daily use. agent-bus is an append-only JSONL message bus and protocol that lets Claude Code, Codex and DeepSeek coordinate in a single checkout.",
        proof: "Aristeca's tests run against a throwaway PostgreSQL; agent-bus is Python standard library only, with a unittest suite.",
        stack: ["TypeScript", "Node.js", "PostgreSQL", "Python"],
        tracks: ["dev"],
        links: [],
    },
    {
        name: "CCCR — Container Code Recognition",
        blurb: "Reads shipping-container identification codes from images, video or a live camera, built on PaddleOCR with a desktop GUI and a Docker image. It grew out of my electrical and electronics engineering final-year project and became the ACCR system published at IEEE.",
        proof: "89.2–90.4% accuracy on the test set, and 58 FPS with multi-process GPU inference on an RTX 3090 (README benchmarks).",
        stack: ["Python", "PaddleOCR", "Docker", "CUDA"],
        tracks: ["dev"],
        links: [
            { label: "Source", href: "https://github.com/laulj/CCCR" },
            { label: "IEEE paper", href: "https://ieeexplore.ieee.org/document/10607358" },
        ],
    },
    {
        name: "CS50 Coursework",
        blurb: "Two Harvard CS50 final projects. A Django cryptocurrency portfolio tracker with live Binance prices, CoinGecko market data and a TradingView net-worth chart, whose backend re-validates every sell against live tickers and the stored balance; and a running log with a React front end over a Django API.",
        stack: ["Django", "Python", "React", "SQLite"],
        tracks: ["dev"],
        links: [
            {
                label: "Crypto portfolio",
                href: "https://github.com/laulj/portfolio",
                note: "Live demo at cs50-portfolio.onrender.com; free tier, about 28 s to wake.",
            },
            { label: "Running log", href: "https://github.com/laulj/runningLog-App" },
        ],
    },
]
