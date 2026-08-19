import { motion } from 'framer-motion'
import { experience, education } from '../data.js'

export default function Experience() {
  return (
    <section id="experience" className="section-line mx-auto max-w-6xl px-6 py-28">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6 }}
        className="mb-12"
      >
        <span className="eyebrow">// 04 — experience &amp; education</span>
        <h2 className="mt-3 font-display text-3xl text-ink dark:text-paper sm:text-4xl">
          Where I've applied what I know
        </h2>
      </motion.div>

      <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
        <div>
          <h3 className="mb-6 font-mono text-sm text-muted">Experience</h3>
          <div className="space-y-6">
            {experience.map((e) => (
              <motion.div
                key={e.role}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5 }}
                className="card-surface rounded-2xl p-6"
              >
                <div className="mb-1 flex flex-wrap items-baseline justify-between gap-2">
                  <h4 className="font-display text-lg text-ink dark:text-paper">{e.role}</h4>
                  <span className="font-mono text-xs text-emerald-dim dark:text-emerald">{e.period}</span>
                </div>
                <p className="mb-4 text-sm text-muted">{e.org}</p>
                <ul className="space-y-2">
                  {e.points.map((pt) => (
                    <li key={pt} className="flex gap-2 text-sm text-muted-light dark:text-muted">
                      <span className="mt-1.5 h-1 w-1 flex-shrink-0 rounded-full bg-emerald" />
                      {pt}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>

        <div id="education">
          <h3 className="mb-6 font-mono text-sm text-muted">Education</h3>
          <div className="space-y-6">
            {education.map((ed) => (
              <motion.div
                key={ed.degree}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5 }}
                className="card-surface rounded-2xl p-6"
              >
                <div className="mb-1 flex flex-wrap items-baseline justify-between gap-2">
                  <h4 className="font-display text-lg text-ink dark:text-paper">{ed.degree}</h4>
                  <span className="font-mono text-xs text-emerald-dim dark:text-emerald">{ed.period}</span>
                </div>
                <p className="mb-1 text-sm text-muted">{ed.school}</p>
                <p className="mb-4 font-mono text-xs text-indigo">{ed.detail}</p>
                <div className="flex flex-wrap gap-1.5">
                  {ed.coursework.map((c) => (
                    <span key={c} className="rounded-full bg-paper dark:bg-ink px-2.5 py-1 font-mono text-[11px] text-muted border border-paper-line dark:border-ink-line">
                      {c}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
