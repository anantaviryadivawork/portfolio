import { notFound } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import type { Metadata } from 'next'
import { getProjectById, PROJECTS, type AccentColor } from '@/lib/projects'
import ScreenshotGallery from '@/components/ScreenshotGallery'

/* ─── Static generation ──────────────────────────────────────────────────── */

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ id: p.id }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>
}): Promise<Metadata> {
  const { id } = await params
  const project = getProjectById(id)
  if (!project) return {}
  return {
    title: `${project.title} – ${project.company} | Ananta Viryadiva`,
    description: project.shortDescription,
  }
}

/* ─── Accent helpers ─────────────────────────────────────────────────────── */

const ACCENT: Record<
  AccentColor,
  { text: string; border: string; bg: string; dot: string }
> = {
  primary: {
    text: 'text-primary',
    border: 'border-primary/30',
    bg: 'bg-primary/5',
    dot: 'bg-primary',
  },
  tertiary: {
    text: 'text-tertiary',
    border: 'border-tertiary/30',
    bg: 'bg-tertiary/5',
    dot: 'bg-tertiary',
  },
  secondary: {
    text: 'text-secondary',
    border: 'border-secondary/30',
    bg: 'bg-secondary/5',
    dot: 'bg-secondary',
  },
}

/* ─── Page ───────────────────────────────────────────────────────────────── */

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const project = getProjectById(id)
  if (!project) notFound()

  const a = ACCENT[project.accentColor]

  /* adjacent projects for prev/next navigation */
  const idx = PROJECTS.findIndex((p) => p.id === project.id)
  const prev = PROJECTS[idx - 1]
  const next = PROJECTS[idx + 1]

  return (
    <div className="min-h-screen bg-background">
      {/* ── Top bar ── */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass-nav border-b border-outline-variant">
        <div className="flex items-center justify-between h-16 max-w-container-max mx-auto px-gutter">
          <Link
            href="/#projects"
            className="flex items-center gap-2 text-on-surface-variant hover:text-on-surface transition-colors font-label-mono text-caption group"
          >
            <span className="material-symbols-outlined text-[18px] group-hover:-translate-x-1 transition-transform">
              arrow_back
            </span>
            All Projects
          </Link>
          <Link
            href="/"
            className="font-label-mono text-body-lg font-bold text-on-surface tracking-tighter hover:text-primary transition-colors"
          >
            AV.DIVA
          </Link>
        </div>
      </nav>

      <div className="pt-16">
        {/* ── Hero ── */}
        <header className="max-w-container-max mx-auto px-gutter pt-16 pb-12">
          {/* Breadcrumb */}
          <div className="flex flex-wrap items-center gap-2 mb-8 font-label-mono text-caption text-outline">
            <Link href="/" className="hover:text-on-surface-variant transition-colors">
              Portfolio
            </Link>
            <span>/</span>
            <Link href="/#projects" className="hover:text-on-surface-variant transition-colors">
              Projects
            </Link>
            <span>/</span>
            <span className={a.text}>{project.company}</span>
          </div>

          {/* Label row */}
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className={`font-label-mono text-caption uppercase tracking-widest ${a.text}`}>
              Case Study
            </span>
          </div>

          {/* Title */}
          <h1
            className={`font-display-lg text-display-lg-mobile md:text-[52px] leading-tight tracking-tight mb-3 ${a.text}`}
          >
            {project.title}
          </h1>

          {/* Company + role */}
          <p className="font-label-mono text-body-md text-on-surface-variant mb-2">
            {project.company}
          </p>
          <p className="font-label-mono text-caption text-outline uppercase tracking-widest mb-12">
            {project.role}
          </p>

          {/* Hero image */}
          {project.imageSrc && (
            <div className="relative rounded-xl technical-border overflow-hidden">
              <Image
                src={project.imageSrc}
                alt={project.imageAlt}
                width={1200}
                height={675}
                className="w-full h-auto"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/70 via-background/10 to-transparent" />
            </div>
          )}
        </header>

        {/* ── Body ── */}
        <div className="max-w-container-max mx-auto px-gutter pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16">
            {/* ── Main column ── */}
            <div className="lg:col-span-2 space-y-12">
              {/* Overview */}
              <section>
                <SectionLabel>Overview</SectionLabel>
                <div className="space-y-4 mt-4">
                  {project.overview.map((para, i) => (
                    <p
                      key={i}
                      className="font-body-md text-body-md text-on-surface-variant leading-[1.8]"
                    >
                      {para}
                    </p>
                  ))}
                </div>
              </section>

              {/* Supporting screenshots */}
              {project.screenshots && project.screenshots.length > 0 && (
                <section>
                  <SectionLabel>Architecture &amp; Workflow</SectionLabel>
                  <div className="mt-4">
                    <ScreenshotGallery screenshots={project.screenshots} />
                  </div>
                </section>
              )}

              {/* What was built */}
              <section>
                <SectionLabel>What Was Built</SectionLabel>
                <ul className="mt-4 space-y-3">
                  {project.highlights.map((item, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <span className={`shrink-0 mt-[5px] w-1.5 h-1.5 rounded-full ${a.dot}`} />
                      <span className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </section>

              {/* Roadmap — only for in-development projects */}
              {project.roadmap && project.roadmap.length > 0 && (
                <section>
                  <div className="flex items-center gap-3 mb-4">
                    <p className="font-label-mono text-caption text-outline uppercase tracking-widest border-b border-outline-variant pb-2 flex-1">
                      What&apos;s Next
                    </p>
                    <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-primary/10 border border-primary/30 font-label-mono text-[10px] text-primary shrink-0 mb-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                      In Development
                    </span>
                  </div>
                  <div className="space-y-8">
                    {project.roadmap.map((phase, i) => (
                      <div key={i} className="relative pl-5 border-l border-outline-variant">
                        <div className={`absolute -left-[5px] top-[6px] w-2.5 h-2.5 rounded-full border-2 ${a.border} bg-background`} />
                        <p className={`font-label-mono text-caption uppercase tracking-wider mb-1 ${a.text}`}>
                          {phase.phase}
                        </p>
                        <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed mb-3">
                          {phase.description}
                        </p>
                        <ul className="space-y-2">
                          {phase.items.map((item, j) => (
                            <li key={j} className="flex items-start gap-3">
                              <span className="shrink-0 mt-[7px] w-1.5 h-1.5 rounded-full border border-outline-variant" />
                              <span className="font-body-md text-caption text-on-surface-variant/70 leading-relaxed">
                                {item}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </section>
              )}
            </div>

            {/* ── Sidebar ── */}
            <aside className="space-y-5">
              {/* Challenge */}
              <div className={`p-5 rounded-xl border ${a.border} ${a.bg}`}>
                <p className={`font-label-mono text-caption uppercase tracking-wider mb-2 ${a.text}`}>
                  Challenge
                </p>
                <p className="font-body-md text-on-surface-variant leading-relaxed">
                  {project.challenge}
                </p>
              </div>

              {/* Impact */}
              <div className={`p-5 rounded-xl border ${a.border} ${a.bg}`}>
                <p className={`font-label-mono text-caption uppercase tracking-wider mb-2 ${a.text}`}>
                  Impact
                </p>
                <p className="font-body-md text-on-surface-variant leading-relaxed">
                  {project.impact}
                </p>
              </div>

              {/* Tech stack */}
              <div className="p-5 bg-surface-container rounded-xl technical-border">
                <p className="font-label-mono text-caption text-outline uppercase tracking-wider mb-3">
                  Tech Stack
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 bg-surface-container-high border border-outline-variant rounded font-label-mono text-caption text-secondary"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Back CTA */}
              <Link
                href="/#contact"
                className={`flex items-center justify-center gap-2 w-full px-4 py-3 rounded-xl border ${a.border} ${a.text} font-label-mono text-caption hover:${a.bg} transition-colors`}
              >
                <span className="material-symbols-outlined text-[16px]">mail</span>
                Get in Touch
              </Link>
            </aside>
          </div>
        </div>

        {/* ── Prev / Next navigation ── */}
        <div className="border-t border-outline-variant">
          <div className="max-w-container-max mx-auto px-gutter py-10 grid grid-cols-2 gap-4">
            {prev ? (
              <Link
                href={`/projects/${prev.id}`}
                className="group flex flex-col gap-1 p-4 rounded-xl technical-border hover:border-outline transition-colors"
              >
                <span className="font-label-mono text-caption text-outline flex items-center gap-1">
                  <span className="material-symbols-outlined text-[14px] group-hover:-translate-x-1 transition-transform">
                    arrow_back
                  </span>
                  Previous
                </span>
                <span className="font-label-mono text-body-md text-on-surface-variant group-hover:text-on-surface transition-colors line-clamp-1">
                  {prev.title}
                </span>
                <span className="font-label-mono text-caption text-outline">{prev.company}</span>
              </Link>
            ) : (
              <div />
            )}

            {next ? (
              <Link
                href={`/projects/${next.id}`}
                className="group flex flex-col gap-1 p-4 rounded-xl technical-border hover:border-outline transition-colors text-right ml-auto w-full"
              >
                <span className="font-label-mono text-caption text-outline flex items-center justify-end gap-1">
                  Next
                  <span className="material-symbols-outlined text-[14px] group-hover:translate-x-1 transition-transform">
                    arrow_forward
                  </span>
                </span>
                <span className="font-label-mono text-body-md text-on-surface-variant group-hover:text-on-surface transition-colors line-clamp-1">
                  {next.title}
                </span>
                <span className="font-label-mono text-caption text-outline">{next.company}</span>
              </Link>
            ) : (
              <div />
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

/* ─── Small helpers ──────────────────────────────────────────────────────── */

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="font-label-mono text-caption text-outline uppercase tracking-widest border-b border-outline-variant pb-2">
      {children}
    </p>
  )
}
