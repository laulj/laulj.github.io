/**
 * Turns a ResumeDocument into one self-contained HTML page for Chromium to print.
 * Same identity as the site: Geist, graphite ink on white, brass for links only,
 * tech as pills. A4, single column, so applicant tracking systems read it in order.
 */
import { readFileSync } from "node:fs"
import { EDUCATION, PERSON, PUBLICATION, type Entry, type ResumeDocument } from "../../src/data/resume-documents.ts"

const font = (file: string) => readFileSync(new URL(`../../src/assets/fonts/${file}`, import.meta.url)).toString("base64")

const escape = (text: string) => text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;")

const bare = (href: string) => href.replace(/^https?:\/\//, "").replace(/\/$/, "")

const link = (href: string, label = bare(href)) => `<a href="${escape(href)}">${escape(label)}</a>`

/** Words that may hold a link, written [like this](https://…). */
const words = (text: string) => escape(text).replace(/\[([^\]]+)\]\((https:[^)]+)\)/g, '<a href="$2">$1</a>')

const pills = (items?: string[]) => (items?.length ? `<ul class="pills">${items.map((item) => `<li>${escape(item)}</li>`).join("")}</ul>` : "")

function entry(item: Entry): string {
    const org = [item.org, item.where].filter(Boolean).join(", ")
    // Long URLs read badly in print, so a certificate link shows its label instead.
    const href = item.link ? link(item.link.href, item.link.href.length > 48 ? item.link.label : undefined) : ""
    return `
<article class="entry">
    <header>
        <h3>${escape(item.title)}${org ? `<span class="org">${escape(org)}</span>` : ""}</h3>
        ${item.when ? `<time>${escape(item.when)}</time>` : ""}
    </header>
    ${item.lede ? `<p>${escape(item.lede)}${href ? ` <span class="ref">${href}</span>` : ""}</p>` : ""}
    ${item.bullets?.length ? `<ul class="bullets">${item.bullets.map((b) => `<li>${words(b)}</li>`).join("")}</ul>` : ""}
    ${!item.lede && href ? `<p class="ref">${href}</p>` : ""}
    ${pills(item.stack)}
</article>`
}

const section = (title: string, body: string, extra = "") => `<section class="${extra}"><h2>${escape(title)}</h2>${body}</section>`

function certificate(item: Entry): string {
    return `<li><span>${escape(item.title)}<span class="org">${escape(item.org ?? "")}</span>${
        item.link ? ` <span class="ref">${link(item.link.href, item.link.label)}</span>` : ""
    }</span><time>${escape(item.when ?? "")}</time></li>`
}

export function renderResume(doc: ResumeDocument): string {
    const contact = [
        escape(PERSON.location),
        link(`tel:${PERSON.phone.replace(/[^+\d]/g, "")}`, PERSON.phone),
        link(`mailto:${PERSON.email}`, PERSON.email),
        ...PERSON.links.map((l) => link(l.href, l.label)),
    ]

    return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>${escape(PERSON.name)}, ${escape(doc.title)}</title>
<meta name="author" content="${escape(PERSON.name)}">
<style>
@font-face { font-family: "Geist"; font-weight: 100 900; src: url(data:font/woff2;base64,${font("geist-latin.woff2")}) format("woff2"); }
@font-face { font-family: "Geist Mono"; font-weight: 100 900; src: url(data:font/woff2;base64,${font("geist-mono-latin.woff2")}) format("woff2"); }

@page { size: A4; margin: 15mm 16mm 14mm; }

:root {
    --ink: #141414;
    --body: #2b2b2a;
    --muted: #6b6a66;
    --rule: #e4e1da;
    --pill: #f4f2ed;
    --brass: #7f6237;
}

* { box-sizing: border-box; margin: 0; padding: 0; }

html {
    font-family: "Geist", sans-serif;
    font-size: 8.9pt;
    line-height: 1.45;
    color: var(--body);
    font-feature-settings: "ss01";
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
}

a { color: var(--brass); text-decoration: none; }

.masthead { padding-bottom: 9pt; border-bottom: 0.75pt solid var(--ink); }
.masthead h1 { font-size: 23pt; line-height: 1.05; font-weight: 600; letter-spacing: -0.025em; color: var(--ink); }
.masthead .role { margin-top: 3pt; font-size: 11pt; font-weight: 450; color: var(--muted); letter-spacing: -0.005em; }
.masthead .contact { display: flex; flex-wrap: wrap; gap: 2pt 10pt; margin-top: 8pt; list-style: none; font-size: 8.1pt; color: var(--body); }

.summary { margin-top: 10pt; font-size: 9.4pt; line-height: 1.5; color: var(--ink); }

section { margin-top: 13pt; }
h2 {
    font-size: 7.4pt;
    font-weight: 600;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: var(--muted);
    padding-bottom: 4pt;
    margin-bottom: 7pt;
    border-bottom: 0.5pt solid var(--rule);
    break-after: avoid;
}

.entry { break-inside: avoid; }
.entry + .entry { margin-top: 9pt; }
.entry header, .certs li { display: flex; justify-content: space-between; align-items: baseline; gap: 12pt; }
.entry h3 { font-size: 9.6pt; font-weight: 600; color: var(--ink); letter-spacing: -0.005em; }
.org { font-weight: 400; color: var(--muted); margin-left: 7pt; }
time { flex: none; font-family: "Geist Mono", monospace; font-size: 7.8pt; color: var(--muted); font-variant-numeric: tabular-nums; }
.entry p { margin-top: 2pt; }
.ref { white-space: nowrap; }

.bullets { margin-top: 3pt; list-style: none; }
/* The dash floats and is not positioned: a positioned bullet is written into the PDF after everything else, and software that
   reads it in order then finds the jobs empty and their bullets in a heap. */
.bullets li { padding-left: 10pt; }
.bullets li + li { margin-top: 2pt; }
.bullets li::before { content: ""; float: left; width: 3pt; height: 0.75pt; margin: 0.62em 5.5pt 0 -8.5pt; background: var(--muted); }

.pills { display: flex; flex-wrap: wrap; gap: 3pt; margin-top: 4.5pt; list-style: none; }
.pills li {
    font-family: "Geist Mono", monospace;
    font-size: 7pt;
    line-height: 1;
    padding: 2.4pt 5.5pt 2.6pt;
    border-radius: 999px;
    background: var(--pill);
    border: 0.5pt solid var(--rule);
    color: var(--body);
}

.skills { display: grid; grid-template-columns: 74pt 1fr; gap: 5pt 10pt; align-items: baseline; }
.skills dt { font-weight: 600; color: var(--ink); }
.skills dd .pills { margin-top: 0; }

.certs { list-style: none; }
.certs li + li { margin-top: 3pt; }
.certs li > span { font-weight: 500; color: var(--ink); }

.languages { list-style: none; display: flex; flex-wrap: wrap; gap: 2pt 14pt; }
</style>
</head>
<body>
<header class="masthead">
    <h1>${escape(PERSON.name)}</h1>
    <p class="role">${escape(doc.title)}</p>
    <ul class="contact">${contact.map((item) => `<li>${item}</li>`).join("")}</ul>
</header>

<p class="summary">${escape(doc.summary)}</p>

${section("Experience", doc.experience.map(entry).join(""))}
${section("Selected projects", doc.projects.map(entry).join(""))}
${section("Skills", `<dl class="skills">${doc.skills.map((group) => `<dt>${escape(group.group)}</dt><dd>${pills(group.items)}</dd>`).join("")}</dl>`)}
${section("Certificates", `<ul class="certs">${doc.certificates.map(certificate).join("")}</ul>`)}
${section("Education", entry(EDUCATION))}
${section("Publication", entry(PUBLICATION))}
${section("Languages", `<ul class="languages">${PERSON.languages.map((l) => `<li>${escape(l)}</li>`).join("")}</ul>`)}
</body>
</html>`
}
