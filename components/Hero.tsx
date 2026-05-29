'use client'

import { motion } from 'framer-motion'
import NeuralCanvas from './NeuralCanvas'

const TAGS = ['QLoRA Fine-Tuning', 'Anti-Hallucination', 'RAG Architecture', 'Agentic Systems', 'ERP Integration']

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1]

const HEADLINE = ['AI Engineer', '& Full Stack', 'Developer']

const DESC_WORDS = 'I build LLM systems that work reliably in production. My focus is grounding language models in live business data through RAG, fine-tuning with QLoRA for domain accuracy, and shipping agentic pipelines with anti-hallucination guarantees.'.split(' ')

const TOKENS = [
  '<|begin_of_text|>', 'attention_mask=1', 'KV_cache·hit', 'pos_emb·RoPE',
  'temperature=0.7', 'QLoRA_r=8·α=32', 'lora_dropout=0.05',
  'hidden_dim=4096', 'n_heads=32', 'rag_score=0.91', 'reward=+1.8',
  '<|eot_id|>', 'vocab=128256', 'ffn_gate_proj', 'rotary_emb',
  'top_p=0.92', 'peft_type=LORA', 'anti_halluc·guard', 'embed_dim=768',
  'cos_sim=0.87', 'chunk_size=512', 'overlap=64', 'bfloat16·quant',
]

function TokenStream() {
  const doubled = [...TOKENS, ...TOKENS]
  return (
    <div className="overflow-hidden pointer-events-none select-none border-t border-outline-variant/15 pt-3 mt-8 -mx-gutter px-gutter">
      <div className="token-ticker gap-10">
        {doubled.map((token, i) => (
          <span key={i} className="font-label-mono text-[10px] text-outline/30 shrink-0 tracking-wide">
            {token}
          </span>
        ))}
      </div>
    </div>
  )
}

function TerminalCard() {
  return (
    <div className="bg-surface-container-low technical-border rounded-2xl overflow-hidden shadow-2xl">
      <div className="flex items-center gap-2 px-5 py-3.5 border-b border-outline-variant/60 bg-surface-container shrink-0">
        <div className="w-3 h-3 rounded-full bg-error/60" />
        <div className="w-3 h-3 rounded-full bg-tertiary/70" />
        <div className="w-3 h-3 rounded-full bg-primary/60" />
        <span className="ml-3 font-label-mono text-[11px] text-outline tracking-wide">ananta@dev:~$</span>
      </div>

      <div className="p-6 font-label-mono text-[12.5px] leading-[2] text-on-surface-variant">
        <p className="text-outline/80 mb-3">$ ananta --profile</p>

        <div className="space-y-0.5">
          <p><span className="text-primary/90 w-20 inline-block">name</span><span className="text-outline/50 mr-2">·</span>Ananta Viryadiva</p>
          <p><span className="text-primary/90 w-20 inline-block">role</span><span className="text-outline/50 mr-2">·</span>AI Engineer</p>
          <p><span className="text-primary/90 w-20 inline-block">status</span><span className="text-outline/50 mr-2">·</span><span className="text-green-400">● available</span></p>
        </div>

        <div className="my-4 border-t border-outline-variant/20" />

        <div className="space-y-0.5">
          <p><span className="text-primary/90 w-20 inline-block">spec</span><span className="text-outline/50 mr-2">·</span>Anti-Hallucination Arch.</p>
          <p>
            <span className="text-primary/90 w-20 inline-block">method</span>
            <span className="text-outline/50 mr-2">·</span>
            <span className="text-tertiary/90">QLoRA · PEFT · 4-bit</span>
          </p>
          <p>
            <span className="text-primary/90 w-20 inline-block">models</span>
            <span className="text-outline/50 mr-2">·</span>
            <span className="text-tertiary/90">LLaMA 3 · Claude · Ollama</span>
          </p>
          <p>
            <span className="text-primary/90 w-20 inline-block">stack</span>
            <span className="text-outline/50 mr-2">·</span>
            <span className="text-tertiary/90">Python · RAG · n8n</span>
          </p>
        </div>

        <div className="my-4 border-t border-outline-variant/20" />

        <div className="space-y-0.5">
          <p><span className="text-primary/90 w-20 inline-block">projects</span><span className="text-outline/50 mr-2">·</span>4 production systems</p>
          <p><span className="text-primary/90 w-20 inline-block">clients</span><span className="text-outline/50 mr-2">·</span>Textilindo · Surya Toto</p>
          <p>
            <span className="w-20 inline-block" />
            <span className="text-outline/50 mr-2"> </span>
            Ecsconstruksi
          </p>
        </div>

        <p className="mt-5 flex items-center gap-1.5 text-outline/60">
          $
          <motion.span
            className="inline-block w-[7px] h-[13px] bg-primary/70"
            animate={{ opacity: [1, 0] }}
            transition={{ duration: 0.75, repeat: Infinity, repeatType: 'reverse', ease: 'linear' }}
          />
        </p>
      </div>
    </div>
  )
}

export default function Hero() {
  const scrollTo = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="relative max-w-container-max mx-auto px-gutter pt-10 pb-14 md:pt-12 md:pb-16 overflow-hidden">

      {/* Neural network canvas background */}
      <div className="absolute inset-0 -z-10 pointer-events-none">
        <NeuralCanvas />
        <motion.div
          className="absolute top-1/4 left-1/4 w-[500px] h-[500px] rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(173,198,255,0.06) 0%, transparent 65%)' }}
          animate={{ x: [0, 36, 0], y: [0, -24, 0] }}
          transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(255,183,134,0.04) 0%, transparent 65%)' }}
          animate={{ x: [0, -24, 0], y: [0, 24, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut', delay: 6 }}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20 items-center">

        {/* ── Left column ── */}
        <div className="flex flex-col min-w-0">

          {/* Availability badge */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: EASE }}
            className="w-fit mb-7"
          >
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-outline-variant/60 bg-surface-container/50 font-label-mono text-[10.5px] text-on-surface-variant/60 uppercase tracking-[0.12em]">
              <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
              Available for work
            </span>
          </motion.div>

          {/* Headline — clip reveal per line + glitch on "AI Engineer" */}
          <h1 className="font-display-lg font-extrabold tracking-[-0.04em] text-[44px] leading-[1.08] sm:text-[52px] md:text-[48px] lg:text-[58px] xl:text-[68px] mb-7 md:mb-9">
            {HEADLINE.map((line, i) => (
              <div key={line} className="overflow-hidden">
                <motion.span
                  className={`block ${i === HEADLINE.length - 1 ? 'text-primary/90' : 'text-on-surface'} ${i === 0 ? 'ai-glitch' : ''}`}
                  initial={{ y: '105%' }}
                  animate={{ y: '0%' }}
                  transition={{ duration: 0.82, ease: EASE, delay: 0.08 + i * 0.09 }}
                >
                  {line}
                </motion.span>
              </div>
            ))}
          </h1>

          {/* Description — word-by-word reveal with blur */}
          <motion.p
            className="font-body-lg text-[15px] md:text-body-lg text-on-surface-variant/75 max-w-[42ch] leading-relaxed mb-7"
            initial="hidden"
            animate="visible"
            variants={{ visible: { transition: { staggerChildren: 0.03, delayChildren: 0.42 } } }}
          >
            {DESC_WORDS.map((word, i) => (
              <motion.span
                key={i}
                className="inline-block mr-[0.28em]"
                variants={{
                  hidden: { opacity: 0, filter: 'blur(4px)', y: 4 },
                  visible: { opacity: 1, filter: 'blur(0px)', y: 0, transition: { duration: 0.4, ease: EASE } },
                }}
              >
                {word}
              </motion.span>
            ))}
          </motion.p>

          {/* Skill tags */}
          <motion.div
            className="flex flex-wrap gap-2 mb-9"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, ease: 'easeOut', delay: 0.52 }}
          >
            {TAGS.map((tag, i) => (
              <motion.span
                key={tag}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.35, ease: EASE, delay: 0.54 + i * 0.07 }}
                className="px-3.5 py-1.5 bg-surface-container technical-border rounded-full font-label-mono text-[11px] tracking-wide text-on-surface-variant/60 cursor-default hover:text-on-surface/90 hover:border-outline-variant/80 transition-colors duration-200"
              >
                {tag}
              </motion.span>
            ))}
          </motion.div>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: EASE, delay: 0.68 }}
            className="flex items-center gap-5"
          >
            <button
              onClick={() => scrollTo('#projects')}
              className="bg-primary text-[#002e6a] px-7 py-3 rounded-lg font-label-mono text-[13px] font-semibold hover:bg-primary-fixed hover:scale-[1.02] active:scale-[0.98] transition-all duration-150 shadow-lg shadow-primary/10"
            >
              View Projects
            </button>
            <button
              onClick={() => scrollTo('#contact')}
              className="font-label-mono text-[13px] text-on-surface-variant/70 flex items-center gap-1.5 group hover:text-on-surface transition-colors duration-200"
            >
              Get in Touch
              <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform duration-200 text-[17px]">
                arrow_forward
              </span>
            </button>
          </motion.div>
        </div>

        {/* ── Right column — Terminal card ── */}
        <motion.div
          initial={{ opacity: 0, y: 40, rotate: 1 }}
          animate={{ opacity: 1, y: 0, rotate: 0 }}
          transition={{ duration: 1, ease: EASE, delay: 0.18 }}
          className="relative group"
        >
          <div className="absolute -inset-4 bg-gradient-to-br from-primary/8 via-transparent to-tertiary/6 rounded-3xl blur-3xl opacity-50 group-hover:opacity-75 transition-opacity duration-700 pointer-events-none" />
          <TerminalCard />
        </motion.div>

      </div>

      {/* Token stream ticker */}
      <TokenStream />

    </section>
  )
}
