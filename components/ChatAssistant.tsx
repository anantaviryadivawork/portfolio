'use client'

import { motion } from 'framer-motion'

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1]

const UPCOMING: { icon: string; title: string; desc: string }[] = [
  {
    icon: 'psychology',
    title: 'Personal AI Agent',
    desc: 'Built on a live agentic system running on my own infrastructure. Not a scripted FAQ — it actually knows my work.',
  },
  {
    icon: 'manage_search',
    title: 'Deep project knowledge',
    desc: 'Ask specific technical questions about architecture decisions, stack choices, and implementation details from any of my projects.',
  },
  {
    icon: 'hub',
    title: 'Same agent, multiple platforms',
    desc: 'The same agent that powers my WhatsApp and Telegram automation, accessible here as a single interface on the portfolio.',
  },
  {
    icon: 'memory',
    title: 'Context-aware conversation',
    desc: 'Supports multi-turn conversations with rolling context memory, so follow-up questions work naturally without losing track.',
  },
]

export default function ChatAssistant() {
  return (
    <section id="ai-assistant" className="max-w-[800px] mx-auto px-gutter py-section-padding-lg">
      <motion.div
        initial={{ opacity: 0, y: 32 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, ease: EASE }}
        className="bg-surface-container-low border border-outline-variant rounded-2xl overflow-hidden shadow-2xl"
      >

        {/* ── Header ── */}
        <div className="px-6 py-4 border-b border-outline-variant bg-surface-container flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-2 h-2 rounded-full bg-primary/40" />
            <span className="font-label-mono text-body-md">AV.DIVA v1.0</span>
          </div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-tertiary/10 border border-tertiary/30 font-label-mono text-[10px] text-tertiary uppercase tracking-widest">
            <span className="w-1.5 h-1.5 rounded-full bg-tertiary animate-pulse" />
            In Development
          </span>
        </div>

        {/* ── Body ── */}
        <div className="p-7 md:p-8">

          {/* Status line */}
          <p className="font-label-mono text-[11px] text-outline/70 mb-5 tracking-wide">
            $ agent --status
          </p>

          {/* Headline */}
          <div className="mb-7">
            <h3 className="font-display-lg text-[26px] md:text-[30px] leading-[1.15] tracking-tight text-on-surface mb-4">
              My AI Agent is currently<br />
              <span className="text-primary/90">under development.</span>
            </h3>
            <p className="font-body-md text-on-surface-variant/75 leading-relaxed max-w-[56ch]">
              When live, this chat connects to my personal AI Agent running on my own infrastructure.
              You can ask anything about my projects, technical decisions, or work experience and
              get real answers from the same agent I use for day-to-day automation.
            </p>
          </div>

          {/* Feature grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
            {UPCOMING.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, ease: EASE, delay: 0.1 + i * 0.07 }}
                className="p-4 bg-surface-container technical-border rounded-xl"
              >
                <div className="flex items-center gap-2 mb-2">
                  <span
                    className="material-symbols-outlined text-primary/70 text-[17px]"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    {f.icon}
                  </span>
                  <p className="font-label-mono text-[11.5px] text-on-surface/80">{f.title}</p>
                </div>
                <p className="font-body-md text-[12.5px] text-on-surface-variant/55 leading-relaxed">
                  {f.desc}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Locked input */}
          <div className="relative">
            <div
              aria-disabled="true"
              className="w-full bg-surface-container-high border border-outline-variant/50 rounded-lg py-3 px-4 font-label-mono text-[13px] text-outline/40 pr-12 select-none cursor-not-allowed"
            >
              Ask about my projects, stack, or experience...
            </div>
            <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-outline/25 text-[20px]">
              lock
            </span>
          </div>
          <p className="font-label-mono text-[10px] text-outline/40 text-center mt-3 uppercase tracking-widest">
            Active when AI Agent is connected
          </p>

        </div>
      </motion.div>
    </section>
  )
}
