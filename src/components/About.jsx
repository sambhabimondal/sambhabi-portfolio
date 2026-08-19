import { motion } from 'framer-motion'
import { profile } from '../data.js'

const fade = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
}

const facts = [
  { label: 'Focus', value: 'Frontend + AI/ML' },
  { label: 'Studying', value: 'B.Tech CSE, Final Year' },
  { label: 'CGPA', value: '8.4 / 10' },
  { label: 'Languages', value: 'English, Hindi, Bengali' },
]

export default function About() {
  return (
    <section id="about" className="section-line mx-auto max-w-6xl px-6 py-28">
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
        variants={fade}
        className="mb-12"
      >
        <span className="eyebrow">// 01 — about</span>
        <h2 className="mt-3 font-display text-3xl text-ink dark:text-paper sm:text-4xl">
          A little about how I work
        </h2>
      </motion.div>

      <div className="grid grid-cols-1 gap-14 lg:grid-cols-[1.3fr_1fr]">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          variants={fade}
          className="space-y-5 text-lg leading-relaxed text-muted-light dark:text-muted"
        >
          <p>{profile.summary}</p>
          <p>
            My path started with frontend — HTML, CSS, and JavaScript, then React once I wanted to
            build things that felt more like products than pages. Along the way, coursework in
            databases and image processing pulled me toward machine learning, and I've been
            building that skill deliberately ever since: RAG systems, agents, and the
            infrastructure (FastAPI, Docker, MLflow) needed to actually ship them.
          </p>
          <p>
            I'm also drawn to eCommerce specifically — Shopify in particular — because it sits
            exactly where frontend craft meets a measurable outcome. A cart page isn't just a UI
            exercise; it either converts or it doesn't, and I like that kind of feedback loop.
          </p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          variants={fade}
          className="card-surface rounded-2xl p-6"
        >
          <p className="font-mono text-xs text-muted mb-5">quick_facts.json</p>
          <dl className="space-y-4">
            {facts.map((f) => (
              <div key={f.label} className="flex items-baseline justify-between gap-4 border-b border-paper-line dark:border-ink-line pb-4 last:border-0 last:pb-0">
                <dt className="font-mono text-xs uppercase tracking-wide text-muted">{f.label}</dt>
                <dd className="text-right text-sm font-medium text-ink dark:text-paper">{f.value}</dd>
              </div>
            ))}
          </dl>
        </motion.div>
      </div>
    </section>
  )
}
