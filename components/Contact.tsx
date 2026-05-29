'use client'

import { motion } from 'framer-motion'
import { FaLinkedin, FaGithub, FaWhatsapp } from 'react-icons/fa'

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1]

const CONTACTS = [
  {
    label: 'Email',
    value: 'ananta.viryadiva.work@gmail.com',
    href: 'mailto:ananta.viryadiva.work@gmail.com',
    icon: 'mail',
    type: 'material' as const,
    color: 'text-primary',
    hoverBorder: 'hover:border-primary/40',
    hoverBg: 'group-hover:bg-primary/10',
  },
  {
    label: 'WhatsApp',
    value: '+62 851-1718-1918',
    href: 'https://wa.me/6285117181918',
    icon: FaWhatsapp,
    type: 'si' as const,
    color: 'text-green-400',
    hoverBorder: 'hover:border-green-400/40',
    hoverBg: 'group-hover:bg-green-400/10',
  },
  {
    label: 'LinkedIn',
    value: 'ananta-viryadiva',
    href: 'https://www.linkedin.com/in/ananta-viryadiva/',
    icon: FaLinkedin,
    type: 'si' as const,
    color: 'text-primary',
    hoverBorder: 'hover:border-primary/40',
    hoverBg: 'group-hover:bg-primary/10',
  },
  {
    label: 'GitHub',
    value: 'anantaviryadivawork',
    href: 'https://github.com/anantaviryadivawork',
    icon: FaGithub,
    type: 'si' as const,
    color: 'text-on-surface/80',
    hoverBorder: 'hover:border-outline',
    hoverBg: 'group-hover:bg-surface-container-high',
  },
]

export default function Contact() {
  return (
    <section
      id="contact"
      className="max-w-container-max mx-auto px-gutter py-section-padding-lg border-t border-outline-variant"
    >
      {/* Header */}
      <motion.div
        className="mb-12"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, ease: EASE }}
      >
        <div className="flex items-center gap-3 mb-4">
          <span className="block w-6 h-px bg-primary/50" />
          <span className="font-label-mono text-caption text-primary uppercase tracking-widest">
            Contact
          </span>
        </div>
        <h2 className="font-headline-md text-headline-md mb-3">Get in Touch</h2>
        <p className="text-on-surface-variant font-body-md max-w-lg">
          Available for freelance and contract work in AI engineering and full-stack development.
          Reach out through any of the channels below.
        </p>
      </motion.div>

      {/* Contact grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {CONTACTS.map((c, i) => (
          <motion.a
            key={c.label}
            href={c.href}
            target={c.href.startsWith('mailto') ? undefined : '_blank'}
            rel={c.href.startsWith('mailto') ? undefined : 'noopener noreferrer'}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: EASE, delay: i * 0.08 }}
            className={`group flex items-center gap-4 p-5 bg-surface-container technical-border rounded-xl ${c.hoverBorder} transition-all duration-200 card-glow`}
          >
            {/* Icon */}
            <div className={`w-10 h-10 flex items-center justify-center bg-surface-container-high rounded-lg ${c.color} ${c.hoverBg} transition-colors duration-200 shrink-0`}>
              {c.type === 'material' ? (
                <span
                  className="material-symbols-outlined text-[20px]"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  {c.icon as string}
                </span>
              ) : (
                <c.icon size={18} />
              )}
            </div>

            {/* Text */}
            <div className="min-w-0">
              <p className="font-label-mono text-[10px] text-outline uppercase tracking-widest mb-0.5">
                {c.label}
              </p>
              <p className={`font-label-mono text-[12.5px] text-on-surface-variant truncate group-hover:${c.color.replace('text-', 'text-')} transition-colors duration-200`}>
                {c.value}
              </p>
            </div>

            {/* Arrow */}
            <span className="material-symbols-outlined text-outline/40 text-[16px] ml-auto shrink-0 group-hover:translate-x-0.5 group-hover:text-outline transition-all duration-200">
              arrow_forward
            </span>
          </motion.a>
        ))}
      </div>
    </section>
  )
}
