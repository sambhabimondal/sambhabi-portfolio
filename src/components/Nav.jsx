import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import ThemeToggle from './ThemeToggle.jsx'
import { navItems } from '../data.js'

export default function Nav() {
  const [active, setActive] = useState('about')
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const sections = navItems.map((n) => document.getElementById(n.id)).filter(Boolean)
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id)
        })
      },
      { rootMargin: '-40% 0px -50% 0px', threshold: 0 }
    )
    sections.forEach((s) => observer.observe(s))
    return () => observer.disconnect()
  }, [])

  const goTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setOpen(false)
  }

  return (
    <header
      className={`fixed top-0 z-50 w-full transition-all duration-300 ${
        scrolled ? 'backdrop-blur-md bg-paper/80 dark:bg-ink/70 border-b border-paper-line dark:border-ink-line' : ''
      }`}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <button
          onClick={() => goTo('hero')}
          className="font-mono text-sm font-medium tracking-tight"
        >
          <span className="text-emerald-dim dark:text-emerald">~/</span>
          <span className="text-ink dark:text-paper">sambhabi</span>
        </button>

        <ul className="hidden md:flex items-center gap-1 rounded-full border border-paper-line dark:border-ink-line bg-paper-soft/60 dark:bg-ink-soft/60 px-1.5 py-1.5">
          {navItems.map((item) => (
            <li key={item.id} className="relative">
              <button
                onClick={() => goTo(item.id)}
                className={`relative z-10 rounded-full px-3.5 py-1.5 font-mono text-xs transition-colors ${
                  active === item.id
                    ? 'text-paper dark:text-ink'
                    : 'text-muted hover:text-ink dark:hover:text-paper'
                }`}
              >
                {active === item.id && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 -z-10 rounded-full bg-ink dark:bg-emerald"
                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                  />
                )}
                {item.label}
              </button>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <ThemeToggle />
          <button
            className="md:hidden flex h-8 w-8 flex-col items-center justify-center gap-1.5"
            onClick={() => setOpen((o) => !o)}
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            <span className={`h-px w-5 bg-ink dark:bg-paper transition-transform ${open ? 'translate-y-[3px] rotate-45' : ''}`} />
            <span className={`h-px w-5 bg-ink dark:bg-paper transition-transform ${open ? '-translate-y-[3px] -rotate-45' : ''}`} />
          </button>
        </div>
      </nav>

      {open && (
        <div className="md:hidden border-t border-paper-line dark:border-ink-line bg-paper dark:bg-ink px-6 py-4">
          <ul className="flex flex-col gap-1">
            {navItems.map((item) => (
              <li key={item.id}>
                <button
                  onClick={() => goTo(item.id)}
                  className={`w-full rounded-lg px-3 py-2.5 text-left font-mono text-sm ${
                    active === item.id ? 'bg-emerald-soft dark:bg-ink-soft text-emerald-dim dark:text-emerald' : 'text-muted'
                  }`}
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  )
}
