/**
 * pnpm resumes            rebuild both PDFs into public/
 * pnpm resumes --html     also write the HTML next to them in .resumes/, for debugging
 *
 * Needs Node 22.18+ (runs TypeScript directly) and a Chromium for Playwright:
 * run `pnpm exec playwright install chromium` once on a new machine.
 */
import { mkdirSync, writeFileSync } from "node:fs"
import { chromium } from "playwright"
import { RESUME_DOCUMENTS } from "../../src/data/resume-documents.ts"
import { renderResume } from "./render.ts"

const MAX_PAGES = 2
const root = new URL("../../", import.meta.url)
const keepHtml = process.argv.includes("--html")

const browser = await chromium.launch()
try {
    const page = await browser.newPage()
    for (const doc of RESUME_DOCUMENTS) {
        const html = renderResume(doc)
        if (keepHtml) {
            mkdirSync(new URL(".resumes/", root), { recursive: true })
            writeFileSync(new URL(`.resumes/${doc.file.replace(/\.pdf$/, ".html")}`, root), html)
        }
        await page.setContent(html, { waitUntil: "load" })
        await page.evaluate("document.fonts.ready")
        const pdf = await page.pdf({ preferCSSPageSize: true, printBackground: true, tagged: true, outline: true })
        writeFileSync(new URL(`public/${doc.file}`, root), pdf)

        // Count pages from the PDF itself so an overlong edit fails loudly.
        const pages = (pdf.toString("latin1").match(/\/Type\s*\/Page[^s]/g) ?? []).length
        console.log(`public/${doc.file}: ${pages} page${pages === 1 ? "" : "s"}, ${(pdf.length / 1024).toFixed(0)} KB`)
        if (pages > MAX_PAGES) process.exitCode = 1
    }
} finally {
    await browser.close()
}
if (process.exitCode) console.error(`A resume runs past ${MAX_PAGES} pages; tighten the copy in src/data/resume-documents.ts.`)
