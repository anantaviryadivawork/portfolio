'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { PROJECTS, type Project, type VisualSlot } from '@/lib/projects'

/* ─── Code visuals for projects without a photo ──────────────────────────── */

function WebAppVisual() {
  return (
    <div className="w-full h-full min-h-[280px] bg-surface-container-high rounded-xl technical-border flex flex-col overflow-hidden">
      <div className="flex items-center gap-2 px-4 py-3 border-b border-outline-variant bg-surface-container shrink-0">
        <div className="w-2.5 h-2.5 rounded-full bg-error/50" />
        <div className="w-2.5 h-2.5 rounded-full bg-tertiary/50" />
        <div className="w-2.5 h-2.5 rounded-full bg-primary/50" />
        <span className="ml-2 font-label-mono text-[10px] text-outline">internal-app/src/index.js</span>
      </div>
      <div className="p-5 font-label-mono text-[12px] space-y-1.5 text-on-surface-variant leading-relaxed flex-1">
        <p>
          <span className="text-primary">const</span>{' '}
          <span className="text-secondary">app</span>{' '}
          <span className="text-on-surface">=</span>{' '}
          <span className="text-tertiary">createWebApp</span>
          <span className="text-on-surface">(&#123;</span>
        </p>
        <p className="pl-5">
          <span className="text-on-surface">stack</span>
          <span className="text-outline">:</span>{' '}
          <span className="text-on-surface">[</span>
          <span className="text-tertiary">&apos;Tailwind&apos;</span>
          <span className="text-outline">, </span>
          <span className="text-tertiary">&apos;MySQL&apos;</span>
          <span className="text-on-surface">],</span>
        </p>
        <p className="pl-5">
          <span className="text-on-surface">features</span>
          <span className="text-outline">:</span>{' '}
          <span className="text-on-surface">[</span>
          <span className="text-tertiary">&apos;RBAC&apos;</span>
          <span className="text-outline">, </span>
          <span className="text-tertiary">&apos;Reporting&apos;</span>
          <span className="text-on-surface">],</span>
        </p>
        <p className="pl-5">
          <span className="text-on-surface">client</span>
          <span className="text-outline">:</span>{' '}
          <span className="text-tertiary">&apos;PT Ecsconstruksi&apos;</span>
          <span className="text-on-surface">,</span>
        </p>
        <p>
          <span className="text-on-surface">&#125;);</span>
        </p>
        <p className="pt-2">
          <span className="text-primary">await</span>{' '}
          <span className="text-secondary">app</span>
          <span className="text-on-surface">.</span>
          <span className="text-tertiary">deploy</span>
          <span className="text-on-surface">();</span>
        </p>
        <p className="pt-3 text-outline text-[11px]">{'// ✓ Production-ready'}</p>
        <p className="text-outline text-[11px]">{'// ✓ Stakeholder-approved'}</p>
        <p className="text-outline text-[11px]">{'// ✓ Delivered on time'}</p>
      </div>
    </div>
  )
}

function AiBotVisual() {
  return (
    <div className="w-full h-full min-h-[280px] bg-surface-container-high rounded-xl technical-border flex flex-col overflow-hidden">
      <div className="flex items-center gap-2 px-4 py-3 border-b border-outline-variant bg-surface-container shrink-0">
        <div className="w-2.5 h-2.5 rounded-full bg-error/50" />
        <div className="w-2.5 h-2.5 rounded-full bg-tertiary/50" />
        <div className="w-2.5 h-2.5 rounded-full bg-primary/50" />
        <span className="ml-2 font-label-mono text-[10px] text-outline">onte-ai/index.js</span>
      </div>
      <div className="p-5 font-label-mono text-[12px] space-y-1.5 text-on-surface-variant leading-relaxed flex-1">
        <p>
          <span className="text-primary">const</span>{' '}
          <span className="text-secondary">onte</span>{' '}
          <span className="text-on-surface">=</span>{' '}
          <span className="text-tertiary">createAssistant</span>
          <span className="text-on-surface">(&#123;</span>
        </p>
        <p className="pl-5">
          <span className="text-on-surface">channels</span>
          <span className="text-outline">:</span>{' '}
          <span className="text-on-surface">[</span>
          <span className="text-tertiary">&apos;WhatsApp&apos;</span>
          <span className="text-outline">, </span>
          <span className="text-tertiary">&apos;Telegram&apos;</span>
          <span className="text-on-surface">],</span>
        </p>
        <p className="pl-5">
          <span className="text-on-surface">memory</span>
          <span className="text-outline">:</span>{' '}
          <span className="text-tertiary">&apos;Redis&apos;</span>
          <span className="text-on-surface">,</span>
        </p>
        <p className="pl-5">
          <span className="text-on-surface">calendar</span>
          <span className="text-outline">:</span>{' '}
          <span className="text-tertiary">&apos;Google Calendar&apos;</span>
          <span className="text-on-surface">,</span>
        </p>
        <p>
          <span className="text-on-surface">&#125;);</span>
        </p>
        <p className="pt-2">
          <span className="text-primary">await</span>{' '}
          <span className="text-secondary">onte</span>
          <span className="text-on-surface">.</span>
          <span className="text-tertiary">connect</span>
          <span className="text-on-surface">();</span>
        </p>
        <p className="pt-3 text-outline text-[11px]">{'// ✓ WhatsApp connected'}</p>
        <p className="text-outline text-[11px]">{'// ✓ Telegram ready'}</p>
        <p className="text-outline text-[11px]">{'// ✓ Calendar synced'}</p>
      </div>
    </div>
  )
}

function OmnichannelVisual() {
  return (
    <div className="w-full h-full min-h-[280px] bg-surface-container-high rounded-xl technical-border flex flex-col overflow-hidden">
      <div className="flex items-center gap-2 px-4 py-3 border-b border-outline-variant bg-surface-container shrink-0">
        <div className="w-2.5 h-2.5 rounded-full bg-error/50" />
        <div className="w-2.5 h-2.5 rounded-full bg-tertiary/50" />
        <div className="w-2.5 h-2.5 rounded-full bg-primary/50" />
        <span className="ml-2 font-label-mono text-[10px] text-outline">chatwoot/inbox.config.js</span>
      </div>
      <div className="p-5 font-label-mono text-[12px] space-y-1.5 text-on-surface-variant leading-relaxed flex-1">
        <p>
          <span className="text-primary">const</span>{' '}
          <span className="text-secondary">inbox</span>{' '}
          <span className="text-on-surface">=</span>{' '}
          <span className="text-tertiary">createOmnichannel</span>
          <span className="text-on-surface">(&#123;</span>
        </p>
        <p className="pl-5">
          <span className="text-on-surface">channels</span>
          <span className="text-outline">:</span>{' '}
          <span className="text-on-surface">[</span>
          <span className="text-tertiary">&apos;WhatsApp&apos;</span>
          <span className="text-outline">, </span>
          <span className="text-tertiary">&apos;Messenger&apos;</span>
          <span className="text-outline">, </span>
          <span className="text-tertiary">&apos;Instagram&apos;</span>
          <span className="text-on-surface">],</span>
        </p>
        <p className="pl-5">
          <span className="text-on-surface">platform</span>
          <span className="text-outline">:</span>{' '}
          <span className="text-tertiary">&apos;Chatwoot&apos;</span>
          <span className="text-on-surface">,</span>
        </p>
        <p className="pl-5">
          <span className="text-on-surface">hosting</span>
          <span className="text-outline">:</span>{' '}
          <span className="text-tertiary">&apos;self-hosted&apos;</span>
          <span className="text-on-surface">,</span>
        </p>
        <p>
          <span className="text-on-surface">&#125;);</span>
        </p>
        <p className="pt-2">
          <span className="text-primary">await</span>{' '}
          <span className="text-secondary">inbox</span>
          <span className="text-on-surface">.</span>
          <span className="text-tertiary">deploy</span>
          <span className="text-on-surface">();</span>
        </p>
        <p className="pt-3 text-outline text-[11px]">{'// ✓ WhatsApp connected'}</p>
        <p className="text-outline text-[11px]">{'// ✓ Messenger & Instagram live'}</p>
        <p className="text-outline text-[11px]">{'// ✓ Migration complete'}</p>
      </div>
    </div>
  )
}

function CodeVisual({ slot }: { slot?: VisualSlot }) {
  if (slot === 'ai-bot') return <AiBotVisual />
  if (slot === 'omnichannel') return <OmnichannelVisual />
  return <WebAppVisual />
}

/* ─── Accent map ─────────────────────────────────────────────────────────── */

const ACCENT = {
  primary: { heading: 'text-primary', label: 'text-primary' },
  tertiary: { heading: 'text-tertiary', label: 'text-tertiary' },
  secondary: { heading: 'text-secondary', label: 'text-secondary' },
}

/* ─── Single project card ────────────────────────────────────────────────── */

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const a = ACCENT[project.accentColor]

  return (
    <motion.div
      initial={{ opacity: 0, y: 52, x: project.imageRight ? -18 : 18 }}
      whileInView={{ opacity: 1, y: 0, x: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
    >
      {/* Visual */}
      <div
        className={`${
          project.imageRight ? 'order-1 lg:order-2' : 'order-2 lg:order-1'
        } relative group overflow-hidden rounded-xl technical-border`}
      >
        {project.imageSrc ? (
          <div className="relative">
            <Image
              src={project.imageSrc}
              alt={project.imageAlt}
              width={800}
              height={500}
              className="w-full h-auto grayscale-[40%] group-hover:grayscale-0 transition-all duration-500"
            />
            <div className="absolute inset-0 bg-background/20 opacity-0 group-hover:opacity-100 transition-opacity" />
          </div>
        ) : (
          <CodeVisual slot={project.visualSlot} />
        )}
      </div>

      {/* Content */}
      <div
        className={`${
          project.imageRight ? 'order-2 lg:order-1' : 'order-1 lg:order-2'
        } space-y-6`}
      >
        {/* Number + title */}
        <div>
          <div className="flex items-center gap-3 mb-2">
            <p className={`font-label-mono text-caption uppercase tracking-widest ${a.label} opacity-60`}>
              Project 0{index + 1}
            </p>
            {project.status === 'in-development' && (
              <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-primary/10 border border-primary/30 font-label-mono text-[10px] text-primary">
                <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                In Development
              </span>
            )}
          </div>
          <h3 className={`font-headline-md text-headline-md ${a.heading}`}>
            {project.title}
          </h3>
          <p className="font-label-mono text-caption text-outline mt-1">
            {project.company}
          </p>
        </div>

        <p className="text-on-surface-variant font-body-md leading-[1.75]">
          {project.shortDescription}
        </p>

        {/* Challenge / Impact */}
        <div className="grid grid-cols-2 gap-4">
          <div className="p-4 bg-surface-container rounded-lg">
            <p className={`font-label-mono text-caption ${a.label} mb-1`}>Challenge</p>
            <p className="text-caption text-on-surface-variant leading-relaxed">
              {project.challenge}
            </p>
          </div>
          <div className="p-4 bg-surface-container rounded-lg">
            <p className={`font-label-mono text-caption ${a.label} mb-1`}>Impact</p>
            <p className="text-caption text-on-surface-variant leading-relaxed">
              {project.impact}
            </p>
          </div>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <motion.span
              key={tag}
              whileHover={{ scale: 1.05, y: -1 }}
              transition={{ duration: 0.2 }}
              className="px-3 py-1 bg-surface-container-high border border-outline-variant rounded-full font-label-mono text-caption text-secondary cursor-default hover:border-secondary/40 transition-colors duration-200"
            >
              {tag}
            </motion.span>
          ))}
        </div>

        {/* CTA */}
        <Link
          href={`/projects/${project.id}`}
          className={`inline-flex items-center gap-2 font-label-mono text-caption ${a.heading} group`}
        >
          <span className="relative">
            View Case Study
            <span className="absolute bottom-0 left-0 w-0 h-px bg-current group-hover:w-full transition-all duration-300" />
          </span>
          <span className="material-symbols-outlined text-[16px] group-hover:translate-x-1.5 transition-transform duration-200">
            arrow_forward
          </span>
        </Link>
      </div>
    </motion.div>
  )
}

/* ─── Section ────────────────────────────────────────────────────────────── */

export default function Projects() {
  return (
    <section
      id="projects"
      className="max-w-container-max mx-auto px-gutter py-section-padding-lg border-t border-outline-variant"
    >
      <motion.div
        className="mb-10"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="flex items-center gap-3 mb-4">
          <span className="block w-6 h-px bg-primary/50" />
          <span className="font-label-mono text-caption text-primary uppercase tracking-widest">
            Selected Work
          </span>
        </div>
        <h2 className="font-headline-md text-headline-md mb-3">Featured Projects</h2>
        <p className="text-on-surface-variant font-body-md max-w-lg">
          Production-grade solutions leveraging state-of-the-art AI stacks.
        </p>
      </motion.div>

      <div className="space-y-section-padding-sm">
        {PROJECTS.map((project, i) => (
          <ProjectCard key={project.id} project={project} index={i} />
        ))}
      </div>
    </section>
  )
}
