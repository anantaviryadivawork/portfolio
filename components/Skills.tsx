'use client'

import React from 'react'
import { motion } from 'framer-motion'
import {
  SiPython,
  SiRust,
  SiMongodb,
  SiMysql,
  SiHtml5,
  SiTailwindcss,
  SiMeta,
  SiHuggingface,
  SiGooglegemini,
  SiAnthropic,
  SiOllama,
  SiLinux,
  SiNodedotjs,
  SiTypescript,
  SiRedis,
  SiDocker,
  SiGit,
  SiNextdotjs,
} from 'react-icons/si'
import type { IconType } from 'react-icons'

/* ─── Types ──────────────────────────────────────────────────────────────── */

interface LLMModel {
  name: string
  label: string
  type: 'si'
  Icon: IconType
}

interface Skill {
  name: string
  type: 'si' | 'material'
  Icon?: IconType
  matIcon?: string
}

interface Category {
  id: string
  matIcon: string
  title: string
  accentClass: string
  iconColorClass: string
  hoverBorderClass: string
  skills: Skill[]
}

/* ─── LLM Models row data ────────────────────────────────────────────────── */

interface LLMModelMat {
  name: string
  label: string
  type: 'material'
  matIcon: string
}

type LLMEntry = LLMModel | LLMModelMat

const LLM_MODELS: LLMEntry[] = [
  { name: 'LLaMA 3',  label: 'Meta',      type: 'si',       Icon: SiMeta              },
  { name: 'Gemini',   label: 'Google',    type: 'si',       Icon: SiGooglegemini      },
  { name: 'Qwen',     label: 'Alibaba AI',type: 'material', matIcon: 'neurology'      },
  { name: 'Claude',   label: 'Anthropic', type: 'si',       Icon: SiAnthropic         },
  { name: 'Ollama',   label: 'Local LLM', type: 'si',       Icon: SiOllama            },
  { name: 'OpenClaw', label: 'Web Intel', type: 'material', matIcon: 'radar' },
]

/* ─── Category cards data ────────────────────────────────────────────────── */

const CATEGORIES: Category[] = [
  {
    id: 'ai-llm',
    matIcon: 'psychology',
    title: 'AI / LLM',
    accentClass: 'text-primary',
    iconColorClass: 'text-primary',
    hoverBorderClass: 'hover:border-primary/50',
    skills: [
      { name: 'Fine-Tuning',    type: 'si',       Icon: SiHuggingface          },
      { name: 'PEFT / LoRA',    type: 'material', matIcon: 'tune'              },
      { name: 'RAG',            type: 'material', matIcon: 'manage_search'     },
      { name: 'Prompt Eng.',    type: 'material', matIcon: 'edit_note'         },
      { name: 'Anti-Halluc.',   type: 'material', matIcon: 'verified'          },
      { name: 'Agentic Design', type: 'material', matIcon: 'schema'            },
    ],
  },
  {
    id: 'full-stack',
    matIcon: 'fluid_med',
    title: 'Full Stack',
    accentClass: 'text-secondary',
    iconColorClass: 'text-secondary',
    hoverBorderClass: 'hover:border-secondary/50',
    skills: [
      { name: 'Node.js',      type: 'si', Icon: SiNodedotjs   },
      { name: 'TypeScript',   type: 'si', Icon: SiTypescript  },
      { name: 'Next.js',      type: 'si', Icon: SiNextdotjs   },
      { name: 'Rust',         type: 'si', Icon: SiRust        },
      { name: 'Tailwind CSS', type: 'si', Icon: SiTailwindcss },
      { name: 'HTML/CSS/JS',  type: 'si', Icon: SiHtml5       },
    ],
  },
  {
    id: 'engineering',
    matIcon: 'terminal',
    title: 'Engineering',
    accentClass: 'text-tertiary',
    iconColorClass: 'text-tertiary',
    hoverBorderClass: 'hover:border-tertiary/50',
    skills: [
      { name: 'Python',           type: 'si',      Icon: SiPython                      },
      { name: 'REST API',         type: 'material', matIcon: 'api'                     },
      { name: 'AI Orchestration', type: 'material', matIcon: 'hub'                     },
      { name: 'Tool Calling',     type: 'material', matIcon: 'extension'               },
      { name: 'ERP Integration',  type: 'material', matIcon: 'integration_instructions' },
      { name: 'MySQL',            type: 'si',       Icon: SiMysql                      },
      { name: 'Meta Platform API', type: 'si',      Icon: SiMeta                       },
      { name: 'Webhook Config.',  type: 'material', matIcon: 'webhook'                 },
    ],
  },
  {
    id: 'tools-infra',
    matIcon: 'cloud',
    title: 'Tools & Infra',
    accentClass: 'text-on-surface',
    iconColorClass: 'text-on-surface/80',
    hoverBorderClass: 'hover:border-on-surface/40',
    skills: [
      { name: 'Redis',       type: 'si',       Icon: SiRedis                },
      { name: 'MongoDB',     type: 'si',       Icon: SiMongodb              },
      { name: 'Docker',      type: 'si',       Icon: SiDocker               },
      { name: 'Git',         type: 'si',       Icon: SiGit                  },
      { name: 'n8n',         type: 'material', matIcon: 'account_tree'      },
      { name: 'VPS · Linux', type: 'si',       Icon: SiLinux                },
      { name: 'Chatwoot',    type: 'material', matIcon: 'support_agent'     },
    ],
  },
]

/* ─── Skill icon cell ────────────────────────────────────────────────────── */

function SkillCell({
  skill,
  iconColorClass,
  delay,
}: {
  skill: Skill
  iconColorClass: string
  delay: number
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.85 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.35, ease: 'easeOut', delay }}
      whileHover={{ y: -3, scale: 1.05 }}
      className="flex flex-col items-center gap-2 p-3 rounded-lg bg-surface-container-high hover:bg-surface-container-highest transition-colors group cursor-default"
    >
      <div className={`${iconColorClass} group-hover:scale-110 transition-transform duration-200`}>
        {skill.type === 'si' && skill.Icon ? (
          <skill.Icon size={26} />
        ) : (
          <span
            className="material-symbols-outlined"
            style={{ fontSize: '26px', fontVariationSettings: "'FILL' 1" }}
          >
            {skill.matIcon}
          </span>
        )}
      </div>
      <span className="text-[10px] font-label-mono text-center text-on-surface-variant leading-tight">
        {skill.name}
      </span>
    </motion.div>
  )
}

/* ─── Main component ─────────────────────────────────────────────────────── */

export default function Skills() {
  return (
    <section
      id="skills"
      className="max-w-container-max mx-auto px-gutter py-section-padding-lg"
    >
      {/* Section title */}
      <motion.div
        className="mb-10 text-center"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="flex items-center justify-center gap-3 mb-4">
          <span className="block w-6 h-px bg-primary/50" />
          <span className="font-label-mono text-caption text-primary uppercase tracking-widest">
            Capabilities
          </span>
          <span className="block w-6 h-px bg-primary/50" />
        </div>
        <h2 className="font-headline-md text-headline-md">Technical Arsenal</h2>
      </motion.div>

      {/* ── LLM Models row ── */}
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.05 }}
        className="mb-10"
      >
        <div className="flex items-center justify-center gap-3 mb-6">
          <span className="block w-8 h-px bg-outline/50" />
          <p className="font-label-mono text-caption text-outline uppercase tracking-widest">
            LLM Models &amp; Platforms
          </p>
          <span className="block w-8 h-px bg-outline/50" />
        </div>

        <div className="flex flex-wrap justify-center gap-3">
          {LLM_MODELS.map((model, idx) => (
            <motion.div
              key={model.name}
              initial={{ opacity: 0, scale: 0.88, y: 10 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1], delay: 0.12 + idx * 0.07 }}
              whileHover={{ y: -4, scale: 1.04 }}
              className="flex items-center gap-3 px-5 py-3 bg-surface-container technical-border rounded-xl hover:border-primary/30 transition-all duration-200 group cursor-default card-glow llm-card-border"
            >
              <div className="text-[24px] text-primary group-hover:scale-110 transition-transform duration-200 inference-icon">
                {model.type === 'si' ? (
                  <model.Icon />
                ) : (
                  <span
                    className="material-symbols-outlined"
                    style={{ fontSize: '24px', fontVariationSettings: "'FILL' 1" }}
                  >
                    {(model as LLMModelMat).matIcon}
                  </span>
                )}
              </div>
              <div>
                <p className="font-label-mono text-[13px] text-on-surface leading-none mb-0.5">
                  {model.name}
                </p>
                <p className="font-label-mono text-[10px] text-outline">{model.label}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* ── Category cards ── */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter">
        {CATEGORIES.map((cat, catIdx) => (
          <motion.div
            key={cat.id}
            initial={{ opacity: 0, y: 36, x: catIdx % 2 === 0 ? -12 : 12 }}
            whileInView={{ opacity: 1, y: 0, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: catIdx * 0.1 }}
            whileHover={{ y: -6 }}
            className={`p-6 bg-surface-container technical-border rounded-xl transition-all duration-300 cursor-default card-glow scan-card ${cat.hoverBorderClass}`}
          style={{ '--scan-delay': `${catIdx * 1.5}s` } as React.CSSProperties}
          >
            {/* Card header */}
            <div className="flex items-center gap-3 mb-5">
              <span
                className={`material-symbols-outlined ${cat.accentClass}`}
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                {cat.matIcon}
              </span>
              <h4 className="font-label-mono text-body-md font-bold uppercase tracking-tight">
                {cat.title}
              </h4>
            </div>

            {/* 2×2 icon grid */}
            <div className="grid grid-cols-2 gap-2">
              {cat.skills.map((skill, skillIdx) => (
                <SkillCell
                  key={skill.name}
                  skill={skill}
                  iconColorClass={cat.iconColorClass}
                  delay={catIdx * 0.08 + skillIdx * 0.06}
                />
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
