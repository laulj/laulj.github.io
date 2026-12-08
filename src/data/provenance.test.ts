import { describe, expect, it } from "vitest"
import { CREDENTIALS, EXPERIENCE, KEY_FIGURES, PENDING_METRICS, RESUMES } from "./resume"
import { FEATURED, MORE, SECURITY } from "./projects"
import * as resume from "./resume"
import * as projects from "./projects"
import * as resumeDocuments from "./resume-documents"
// Vite inlines the workflow as text, so the check stays inside the app tsconfig.
import workflow from "../../.github/workflows/pages.yml?raw"

/**
 * These are not tests of behaviour; the site has almost none. They are tests of
 * claims. The page asks a reader to trust its numbers, so the failure worth
 * guarding is a figure quietly appearing without a source or a date.
 */

describe("every rendered number is checkable", () => {
    it.each(KEY_FIGURES)("$value carries a date and a source", (metric) => {
        expect(metric.asOf).toMatch(/^\d{4}(-\d{2})?$/)
        expect(metric.provenance.ref.trim().length).toBeGreaterThan(0)
        expect(metric.provenance.url?.length).toBeGreaterThan(0)
    })

    it("keeps unverifiable claims out of the rendered set", () => {
        const rendered = KEY_FIGURES.map((metric) => metric.value)
        for (const pending of PENDING_METRICS) {
            expect(rendered).not.toContain(pending.value)
            expect(pending.asOf).toBe("")
        }
    })

    it("gives every featured project a key figure and somewhere to go", () => {
        for (const project of FEATURED) {
            expect(project.figure.value.length).toBeGreaterThan(0)
            expect(project.cta.href.length).toBeGreaterThan(0)
        }
    })
})

describe("the documents behind the page", () => {
    it("hands each kind of role a different resume, served from the site root", () => {
        const hrefs = Object.values(RESUMES).map((resume) => resume.href)
        expect(new Set(hrefs).size).toBe(hrefs.length)
        for (const href of hrefs) expect(href).toMatch(/^\/[^/]+\.pdf$/)
    })

    it("links the degree certificate the deploy smoke check expects", () => {
        expect(EXPERIENCE.some((role) => role.link?.href === "/EEBachelorDegCertificate.pdf")).toBe(true)
    })

    it("gives every credential an issuer and a date, and links all but a few", () => {
        for (const credential of CREDENTIALS) {
            expect(credential.issuer.length).toBeGreaterThan(0)
            expect(credential.when.length).toBeGreaterThan(0)
        }
        const unlinked = CREDENTIALS.filter((credential) => !credential.url)
        expect(unlinked.length).toBeLessThanOrEqual(1)
    })
})

describe("the resume PDFs", () => {
    it("are built to the files the site links and the deploy smoke-checks", () => {
        for (const doc of resumeDocuments.RESUME_DOCUMENTS) {
            expect(Object.values(RESUMES).map((r) => r.href)).toContain(`/${doc.file}`)
            expect(workflow).toContain(doc.file)
        }
    })

    it("leave the unsourced figures out", () => {
        const text = JSON.stringify(resumeDocuments)
        for (const pending of PENDING_METRICS) expect(text).not.toContain(pending.value)
        expect(text).not.toContain("30,000")
    })
})

describe("house style", () => {
    // The middle dot reads as filler punctuation; the design never uses it as a separator.
    it("never uses a middle dot", () => {
        const text = JSON.stringify([resume, projects, resumeDocuments, FEATURED, SECURITY, MORE])
        expect(text).not.toContain("·")
    })
})
