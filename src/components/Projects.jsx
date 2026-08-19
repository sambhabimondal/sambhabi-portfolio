import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { projects } from '../data.js'

function ProjectCard({ project, index }) {
  const [open, setOpen] = useState(false)
  const isShipped = project.status === 'shipped'

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay: (index % 3) * 0.08 }}
      className="card-surface flex flex-col rounded-2xl p-6 transition-shadow hover:shadow-lg"
    >
      <div className="mb-4 flex items-start justify-between gap-3">
        <span
          className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[11px] ${
            isShipped
              ? 'border-emerald/30 bg-emerald-soft text-emerald-dim dark:bg-ink dark:text-emerald'
              : 'border-indigo/30 bg-indigo-soft text-indigo dark:bg-ink dark:text-indigo'
          }`}
        >
          <span className={`h-1.5 w-1.5 rounded-full ${isShipped ? 'bg-emerald' : 'bg-indigo'}`} />
          {project.tag}
        </span>
      </div>

      <h3 className="font-display text-xl text-ink dark:text-paper">{project.title}</h3>
      <p className="mt-3 text-sm leading-relaxed text-muted-light dark:text-muted">
        {project.description}
      </p>

      <div className="mt-4 flex flex-wrap gap-1.5">
        {project.tech.map((t) => (
          <span key={t} className="rounded-full bg-paper dark:bg-ink px-2.5 py-1 font-mono text-[11px] text-muted border border-paper-line dark:border-ink-line">
            {t}
          </span>
        ))}
      </div>

      <button
        onClick={() => setOpen((o) => !o)}
        className="mt-5 flex items-center gap-1.5 font-mono text-xs text-emerald-dim dark:text-emerald"
        aria-expanded={open}
      >
        {open ? 'Hide details' : 'View details'}
        <span className={`inline-block transition-transform ${open ? 'rotate-180' : ''}`}>↓</span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <div className="mt-5 space-y-4 border-t border-paper-line dark:border-ink-line pt-5 text-sm">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wide text-muted mb-1.5">Problem it solves</p>
                <p className="leading-relaxed text-muted-light dark:text-muted">{project.problem}</p>
              </div>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wide text-muted mb-1.5">Features</p>
                <ul className="space-y-1.5">
                  {project.features.map((f) => (
                    <li key={f} className="flex gap-2 text-muted-light dark:text-muted">
                      <span className="mt-1.5 h-1 w-1 flex-shrink-0 rounded-full bg-emerald" />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wide text-muted mb-1.5">Future improvements</p>
                <ul className="space-y-1.5">
                  {project.future.map((f) => (
                    <li key={f} className="flex gap-2 text-muted-light dark:text-muted">
                      <span className="mt-1.5 h-1 w-1 flex-shrink-0 rounded-full bg-indigo" />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="pt-1 font-mono text-xs text-ink dark:text-paper">{project.result}</div>
              {project.link && (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 font-mono text-xs text-emerald-dim dark:text-emerald underline underline-offset-4"
                >
                  View on GitHub →
                </a>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export default function Projects() {
  const shipped = projects.filter((p) => p.status === 'shipped')
  const inProgress = projects.filter((p) => p.status === 'in-progress')

  return (
    <section id="projects" className="section-line mx-auto max-w-6xl px-6 py-28">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6 }}
        className="mb-12"
      >
        <span className="eyebrow">// 03 — projects</span>
        <h2 className="mt-3 font-display text-3xl text-ink dark:text-paper sm:text-4xl">
          Completed work, and what's on my bench right now
        </h2>
        <p className="mt-4 max-w-2xl text-muted-light dark:text-muted">
          I'd rather show you real, in-progress work than pad this section. Everything below is
          labeled accurately.
        </p>
      </motion.div>

      <div className="mb-16">
        <h3 className="mb-6 font-mono text-sm text-muted">Shipped</h3>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {shipped.map((p, i) => (
            <ProjectCard key={p.id} project={p} index={i} />
          ))}
        </div>
      </div>

      <div>
        <h3 className="mb-6 font-mono text-sm text-muted">Currently building</h3>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {inProgress.map((p, i) => (
            <ProjectCard key={p.id} project={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
