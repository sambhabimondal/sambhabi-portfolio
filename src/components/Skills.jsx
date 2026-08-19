import { motion } from 'framer-motion'
import { skills } from '../data.js'

const groups = [
  { key: 'frontend', title: 'Frontend', desc: 'What I build interfaces with' },
  { key: 'programming', title: 'Programming', desc: 'Languages I write logic in' },
  { key: 'tools', title: 'Tools', desc: 'How I work day to day' },
  { key: 'learning', title: 'Currently learning', desc: 'What I\'m actively leveling up' },
]

const levelStyle = {
  Proficient: 'bg-emerald-soft text-emerald-dim dark:bg-ink dark:text-emerald border-emerald/30',
  'Working knowledge': 'bg-indigo-soft text-indigo dark:bg-ink dark:text-indigo border-indigo/30',
  Learning: 'bg-paper-soft text-muted dark:bg-ink-soft border-paper-line dark:border-ink-line',
}

export default function Skills() {
  return (
    <section id="skills" className="section-line mx-auto max-w-6xl px-6 py-28">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6 }}
        className="mb-12"
      >
        <span className="eyebrow">// 02 — skills</span>
        <h2 className="mt-3 font-display text-3xl text-ink dark:text-paper sm:text-4xl">
          What I bring, and what I'm building next
        </h2>
        <p className="mt-4 max-w-2xl text-muted-light dark:text-muted">
          I try to be honest about the difference between what I've used in real projects and what
          I'm still learning. Both matter to how I'll grow on a team.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        {groups.map((group, gi) => (
          <motion.div
            key={group.key}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: gi * 0.08 }}
            className="card-surface rounded-2xl p-6"
          >
            <div className="mb-5">
              <h3 className="font-display text-xl text-ink dark:text-paper">{group.title}</h3>
              <p className="mt-1 text-sm text-muted">{group.desc}</p>
            </div>
            <div className="flex flex-wrap gap-2">
              {skills[group.key].map((s) => (
                <span
                  key={s.name}
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 font-mono text-xs transition-transform hover:-translate-y-0.5 ${levelStyle[s.level]}`}
                >
                  {s.name}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
