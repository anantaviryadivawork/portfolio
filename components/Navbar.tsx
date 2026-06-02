'use client'

import { useState, useEffect } from 'react'

interface NavLink {
  label: string
  href: string
  scrollTarget: string
}

const NAV_LINKS: NavLink[] = [
  { label: 'Projects', href: '#projects', scrollTarget: '#projects' },
  { label: 'Skills',   href: '#skills',   scrollTarget: '#skills'   },
  { label: 'Contact',  href: '#contact',  scrollTarget: '#contact'  },
]

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen]     = useState(false)
  const [activeSection, setActiveSection] = useState('')
  const [scrollPct, setScrollPct]       = useState(0)

  /* Active section via IntersectionObserver */
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(`#${entry.target.id}`)
        })
      },
      { rootMargin: '-40% 0px -55% 0px' }
    )
    document.querySelectorAll('section[id]').forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  /* Scroll progress bar */
  useEffect(() => {
    const onScroll = () => {
      const el = document.documentElement
      const pct = (el.scrollTop / (el.scrollHeight - el.clientHeight)) * 100
      setScrollPct(Math.min(pct, 100))
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollTo = (target: string) => {
    setIsMenuOpen(false)
    document.querySelector(target)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <nav className="fixed top-0 w-full z-50 glass-nav border-b border-outline-variant">
      <div className="flex justify-between items-center h-16 max-w-container-max mx-auto px-gutter">
        {/* Brand */}
        <div className="font-label-mono text-body-lg font-bold text-on-surface tracking-tighter cursor-default">
          AV.DIVA
        </div>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map(({ label, href, scrollTarget }) => (
            <button
              key={`${label}-${href}`}
              onClick={() => scrollTo(scrollTarget)}
              className={`font-body-md transition-colors duration-200 ${
                activeSection === href
                  ? 'text-primary'
                  : 'text-on-surface-variant hover:text-primary'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Desktop CTAs */}
        <div className="hidden md:flex items-center gap-4">
          <a
            href="https://github.com/anantaviryadivawork"
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 border border-outline-variant text-on-surface-variant font-label-mono text-caption rounded-lg hover:text-on-surface hover:border-outline transition-all"
          >
            GitHub
          </a>
          <a
            href="/Ananta-Viryadiva-Resume.pdf"
            download="Ananta-Viryadiva-Resume.pdf"
            className="bg-[#EDEDED] text-[#000000] px-4 py-2 rounded-lg font-label-mono text-caption font-bold hover:bg-white transition-all"
          >
            Resume
          </a>
        </div>

        {/* Hamburger */}
        <button
          className="md:hidden flex flex-col justify-center gap-1.5 p-2"
          onClick={() => setIsMenuOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          <span className={`block w-6 h-0.5 bg-on-surface transition-all duration-300 origin-center ${isMenuOpen ? 'translate-y-2 rotate-45' : ''}`} />
          <span className={`block w-6 h-0.5 bg-on-surface transition-opacity duration-300 ${isMenuOpen ? 'opacity-0' : ''}`} />
          <span className={`block w-6 h-0.5 bg-on-surface transition-all duration-300 origin-center ${isMenuOpen ? '-translate-y-2 -rotate-45' : ''}`} />
        </button>
      </div>

      {/* Scroll progress bar */}
      <div className="absolute bottom-0 left-0 h-[2px] bg-primary/80 transition-all duration-75" style={{ width: `${scrollPct}%` }} />

      {/* Mobile drawer */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out bg-surface-container-low border-b border-outline-variant ${
          isMenuOpen ? 'max-h-72 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="flex flex-col gap-1 px-gutter pb-5 pt-3">
          {NAV_LINKS.map(({ label, href, scrollTarget }) => (
            <button
              key={`mobile-${label}-${href}`}
              onClick={() => scrollTo(scrollTarget)}
              className={`text-left font-body-md py-2.5 border-b border-outline-variant/30 transition-colors last:border-0 ${
                activeSection === href ? 'text-primary' : 'text-on-surface-variant'
              }`}
            >
              {label}
            </button>
          ))}
          <div className="flex gap-3 pt-3">
            <a
              href="https://github.com/anantaviryadivawork"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 border border-outline-variant text-on-surface-variant font-label-mono text-caption rounded-lg"
            >
              GitHub
            </a>
            <a
              href="/Ananta-Viryadiva-Resume.pdf"
              download="Ananta-Viryadiva-Resume.pdf"
              className="bg-[#EDEDED] text-[#000000] px-4 py-2 rounded-lg font-label-mono text-caption font-bold"
            >
              Resume
            </a>
          </div>
        </div>
      </div>
    </nav>
  )
}
