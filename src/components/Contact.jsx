import { motion } from 'framer-motion'
import { profile } from '../data.js'

const links = [
  { label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
  { label: 'GitHub', value: 'github.com/sambhabimondal', href: profile.github },
  { label: 'LinkedIn', value: 'linkedin.com/in/sambhabimondal', href: profile.linkedin },
]

export default function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-6xl px-6 py-28">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6 }}
        className="card-surface relative overflow-hidden rounded-3xl p-8 sm:p-12"
      >
        <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-emerald/10 blur-3xl" />
        <div className="pointer-events-none absolute -left-24 -bottom-24 h-64 w-64 rounded-full bg-indigo/10 blur-3xl" />

        <span className="eyebrow">// 06 — contact</span>
        <h2 className="mt-3 max-w-xl font-display text-3xl text-ink dark:text-paper sm:text-4xl">
          Hiring for frontend, Shopify, or AI/ML? Let's talk.
        </h2>
        <p className="mt-4 max-w-lg text-muted-light dark:text-muted">
          I'm actively looking for internship opportunities. If my work looks like a fit, reach out
          — I reply quickly.
        </p>

        <div className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-3">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              target={l.href.startsWith('http') ? '_blank' : undefined}
              rel={l.href.startsWith('http') ? 'noreferrer' : undefined}
              className="group flex flex-col rounded-xl border border-paper-line dark:border-ink-line bg-paper dark:bg-ink px-5 py-4 transition-colors hover:border-emerald"
            >
              <span className="font-mono text-[11px] uppercase tracking-wide text-muted">{l.label}</span>
              <span className="mt-1 truncate text-sm font-medium text-ink dark:text-paper group-hover:text-emerald-dim dark:group-hover:text-emerald">
                {l.value}
              </span>
            </a>
          ))}
        </div>

        <a
          href={`mailto:${profile.email}`}
          className="mt-10 inline-flex items-center gap-2 rounded-full bg-ink dark:bg-emerald px-7 py-3.5 font-mono text-sm text-paper dark:text-ink transition-transform hover:-translate-y-0.5"
        >
          $ send_message --to="sambhabi"
        </a>
      </motion.div>

      <footer className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-paper-line dark:border-ink-line pt-8 text-xs text-muted sm:flex-row">
        <p className="font-mono">© {new Date().getFullYear()} Sambhabi Mondal. Built with React &amp; Tailwind.</p>
        <p className="font-mono">Designed and coded from Kolkata.</p>
      </footer>
    </section>
  )
}
