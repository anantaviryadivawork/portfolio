'use client'

interface FooterLink {
  label: string
  href: string
}

const LINKS: FooterLink[] = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/ananta-viryadiva/' },
  { label: 'GitHub', href: 'https://github.com/anantaviryadivawork' },
  { label: 'Email', href: 'mailto:ananta.viryadiva.work@gmail.com' },
]

export default function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

  return (
    <footer className="border-t border-outline-variant py-section-padding-sm relative">
      <div className="max-w-container-max mx-auto px-gutter flex flex-col items-center gap-8">
        <div className="font-label-mono text-body-md text-on-surface font-bold tracking-tighter">
          AV.DIVA
        </div>

        <div className="flex gap-8 text-on-surface-variant font-body-md">
          {LINKS.map(({ label, href }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith('mailto') ? undefined : '_blank'}
              rel={href.startsWith('mailto') ? undefined : 'noopener noreferrer'}
              className="relative group hover:text-on-surface transition-colors duration-200"
            >
              {label}
              <span className="absolute bottom-0 left-0 w-0 h-px bg-on-surface group-hover:w-full transition-all duration-300" />
            </a>
          ))}
        </div>

        <div className="text-caption font-label-mono text-outline">
          © 2026 Ananta Viryadiva. Built with Precision.
        </div>
      </div>

      {/* Back to top */}
      <button
        onClick={scrollToTop}
        aria-label="Back to top"
        className="absolute right-8 bottom-8 w-10 h-10 border border-outline-variant rounded-lg flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:border-outline transition-all hover:-translate-y-1"
      >
        <span className="material-symbols-outlined text-[18px]">arrow_upward</span>
      </button>
    </footer>
  )
}
