import type { FC } from "react"
import { FEATURED, MORE, SECURITY } from "@/data/projects"
import { ABOUT, CONTACT, CREDENTIALS, EXPERIENCE, KEY_FIGURES, RESUMES, SKILLS } from "@/data/resume"

const isExternal = (href: string) => /^https?:/.test(href)
const external = (href: string) => (isExternal(href) ? { target: "_blank", rel: "noreferrer" } : {})

/** Each figure links to where it can be checked; the title says what the source is. */
export const KeyFigures: FC = () => (
    <section aria-label="Key figures" className="reveal mx-auto max-w-[1160px] px-6 pb-20">
        <div className="grid grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-px overflow-hidden rounded-2xl border border-line bg-line">
            {KEY_FIGURES.map((figure) => (
                <a
                    key={figure.value}
                    href={figure.provenance.url}
                    title={`Source: ${figure.provenance.ref}`}
                    {...external(figure.provenance.url ?? "")}
                    className="group bg-card p-6 text-body transition-colors duration-[var(--dur-fast)] ease-[var(--ease-out)] hover:bg-sand hover:text-body"
                >
                    <p className="text-[34px] font-medium text-ink">{figure.value}</p>
                    <p className="mt-1 text-sm">{figure.label}</p>
                </a>
            ))}
        </div>
    </section>
)

const Pill: FC<{ children: string }> = ({ children }) => (
    <span className="inline-flex items-center rounded-full border border-line bg-sand px-[11px] py-1 text-xs font-medium text-ink">{children}</span>
)

export const Work: FC = () => (
    <section id="work" className="reveal mx-auto max-w-[1160px] scroll-mt-6 px-6 pb-[88px]">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-3">
            <h2 className="text-[clamp(2rem,4vw,2.375rem)] tracking-[-0.01em]">Selected work</h2>
            <p className="text-[15px]">Client systems and products running today.</p>
        </div>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(440px,100%),1fr))] gap-6">
            {FEATURED.map((project) => (
                <article key={project.name} className="lift flex flex-col overflow-hidden rounded-[20px] border border-line bg-card">
                    <div className="flex flex-wrap items-baseline gap-3.5 border-b border-line bg-sand px-6 py-7">
                        <p className="text-[56px] leading-none font-medium tracking-[-0.04em] text-ink">{project.figure.value}</p>
                        <p className="text-[15px]">{project.figure.label}</p>
                    </div>
                    <div className="flex grow flex-col gap-3 p-6">
                        <div className="flex items-center justify-between gap-3">
                            <p className="text-xs font-semibold tracking-[0.08em] text-brass uppercase">{project.tag}</p>
                            <span className="rounded-full border border-line px-2.5 py-[3px] text-xs font-medium text-ink">{project.status}</span>
                        </div>
                        <h3 className="text-2xl">{project.name}</h3>
                        <p className="text-[15px] leading-relaxed">{project.blurb}</p>
                        <ul aria-label="Built with" className="flex flex-wrap gap-1.5">
                            {project.stack.map((tech) => (
                                <li key={tech}>
                                    <Pill>{tech}</Pill>
                                </li>
                            ))}
                        </ul>
                        <div className="mt-auto flex flex-wrap items-baseline gap-x-5 gap-y-1 pt-1">
                            <a href={project.cta.href} {...external(project.cta.href)} className="text-[15px] font-semibold">
                                {project.cta.label} <span className="arrow">→</span>
                            </a>
                            {project.secondary && (
                                <a href={project.secondary.href} {...external(project.secondary.href)} className="ul text-sm font-medium">
                                    {project.secondary.label}
                                </a>
                            )}
                        </div>
                        {project.note && <p className="text-[13px] text-muted">{project.note}</p>}
                    </div>
                </article>
            ))}
        </div>
    </section>
)

export const Security: FC = () => (
    <section id="security" className="bg-ink text-night-body">
        <div className="mx-auto max-w-[1160px] px-6 py-20">
            <div className="flex flex-wrap items-end justify-between gap-3">
                <h2 className="text-[clamp(2rem,4vw,2.375rem)] tracking-[-0.01em] text-white">Smart contract security</h2>
                <a href={RESUMES.security.href} className="ul text-sm font-medium text-night-link hover:text-white">
                    {RESUMES.security.label}
                </a>
            </div>
            <p className="mt-3 max-w-[640px] text-[17px] leading-relaxed">
                Independent and competitive audits, with the reports published wherever the terms allow it.
            </p>
            <div className="mt-9 grid grid-cols-[repeat(auto-fit,minmax(min(280px,100%),1fr))] gap-5">
                {SECURITY.map((item) => (
                    <article key={item.name} className="lift flex flex-col gap-2.5 rounded-2xl border border-night-line p-6">
                        <h3 className="text-[21px] text-white">{item.name}</h3>
                        <p className="text-[15px] leading-relaxed">{item.blurb}</p>
                        <a
                            href={item.cta.href}
                            {...external(item.cta.href)}
                            className="mt-auto text-[15px] font-semibold text-night-link hover:text-white"
                        >
                            {item.cta.label} <span className="arrow">→</span>
                        </a>
                    </article>
                ))}
            </div>
        </div>
    </section>
)

export const More: FC = () => (
    <section aria-labelledby="more-title" className="reveal mx-auto max-w-[1160px] px-6 py-20">
        <h2 id="more-title" className="text-[28px]">
            More projects
        </h2>
        <ul className="mt-5 border-t border-line">
            {MORE.map((project) => {
                const body = (
                    <>
                        <span className="flex-[0_0_260px] font-semibold text-ink">{project.name}</span>
                        <span className="flex-[1_1_360px] text-[15px]">{project.blurb}</span>
                    </>
                )
                const className = "row flex flex-wrap gap-x-6 gap-y-1.5 border-b border-line py-[18px] text-body"
                return (
                    <li key={project.name}>
                        {project.href ? (
                            <a href={project.href} {...external(project.href)} className={`${className} hover:text-body`}>
                                {body}
                            </a>
                        ) : (
                            <div className={className}>{body}</div>
                        )}
                    </li>
                )
            })}
        </ul>
    </section>
)

export const Experience: FC = () => (
    <section id="experience" className="reveal mx-auto flex max-w-[1160px] scroll-mt-6 flex-wrap gap-12 px-6 pb-20">
        <div className="flex-[1_1_300px]">
            <h2 className="text-[28px]">Experience</h2>
        </div>
        <ol className="flex min-w-0 flex-[999_1_560px] flex-col">
            {EXPERIENCE.map((role) => (
                <li key={role.role} className="flex flex-wrap gap-x-6 gap-y-1 border-b border-line py-5">
                    <p className="flex-[0_0_140px] text-sm font-medium text-muted">{role.when}</p>
                    <div className="flex-[1_1_320px]">
                        <p className="font-semibold text-ink">{role.role}</p>
                        <p className="mt-1 text-[15px] leading-[1.55]">{role.detail}</p>
                        {role.link && (
                            <a href={role.link.href} {...external(role.link.href)} className="ul mt-1.5 inline-block text-sm font-medium">
                                {role.link.label}
                            </a>
                        )}
                    </div>
                </li>
            ))}
        </ol>
    </section>
)

export const About: FC = () => (
    <section id="about" className="reveal mx-auto flex max-w-[1160px] scroll-mt-6 flex-wrap gap-12 px-6 pb-20">
        <div className="flex-[1_1_300px]">
            <h2 className="text-[28px]">About</h2>
        </div>
        <div className="flex min-w-0 flex-[999_1_560px] flex-col gap-5">
            <p className="text-lg leading-[1.7]">{ABOUT}</p>
            <ul aria-label="Skills" className="flex flex-wrap gap-2">
                {SKILLS.map((skill) => (
                    <li key={skill} className="rounded-full border border-[#dad7cf] bg-card px-3 py-1.5 text-[13px] font-medium text-ink">
                        {skill}
                    </li>
                ))}
            </ul>
            <div className="mt-2">
                <h3 className="text-sm font-medium tracking-[0.06em] text-brass uppercase">Certifications</h3>
                <ul className="mt-2 border-t border-line">
                    {CREDENTIALS.map((credential) => (
                        <li key={credential.title} className="flex flex-wrap gap-x-6 gap-y-0.5 border-b border-line py-3 text-[15px]">
                            <span className="flex-[0_0_96px] text-sm font-medium text-muted">{credential.when}</span>
                            <span className="flex-[1_1_280px]">
                                {credential.url ? (
                                    <a href={credential.url} {...external(credential.url)} className="ul font-medium">
                                        {credential.title}
                                    </a>
                                ) : (
                                    <span className="font-medium text-ink">{credential.title}</span>
                                )}
                                <span className="text-muted">, {credential.issuer}</span>
                            </span>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    </section>
)

export const Contact: FC = () => (
    <section id="contact" className="reveal mx-auto max-w-[1160px] scroll-mt-6 px-6 pb-16">
        <div className="flex flex-wrap items-center justify-between gap-8 rounded-[28px] bg-ink-soft px-8 py-12 text-chip sm:px-12 sm:py-14">
            <div className="flex-[1_1_420px]">
                <h2 className="text-[clamp(2rem,4vw,2.5rem)] text-white">Let’s build something reliable.</h2>
                <p className="mt-3 text-[17px] leading-relaxed">Hiring, a client project, or an audit: I reply within a day.</p>
            </div>
            <div className="flex flex-wrap gap-3">
                <a
                    href={`mailto:${CONTACT.email}`}
                    className="btn rounded-full bg-white px-6 py-[15px] font-semibold text-ink-soft hover:text-ink-soft"
                >
                    Email me
                </a>
                <a
                    href={CONTACT.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="btn rounded-full border border-white/50 px-[22px] py-[14px] font-semibold text-white hover:text-white"
                >
                    LinkedIn
                </a>
            </div>
        </div>
        <p className="mt-7 text-[13px] text-muted">© {new Date().getFullYear()} Lau Lok Jing, Kuala Lumpur, Malaysia</p>
    </section>
)
