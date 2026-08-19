import { motion } from 'framer-motion'
import { learningRoadmap, shopifyFocus } from '../data.js'

const stageColor = {
  Building: 'bg-emerald',
  Practicing: 'bg-indigo',
  Starting: 'bg-muted',
}

export default function LearningJourney() {
  return (
    <section id="learning" className="section-line mx-auto max-w-6xl px-6 py-28">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6 }}
        className="mb-12"
      >
        <span className="eyebrow">// 05 — learning journey</span>
        <h2 className="mt-3 font-display text-3xl text-ink dark:text-paper sm:text-4xl">
          Where I'm headed, not just where I've been
        </h2>
        <p className="mt-4 max-w-2xl text-muted-light dark:text-muted">
          I'm not going to pretend I'm an expert in Shopify or AI/ML — I'm not. This is what I'm
          actively practicing right now, and how far along each thing is.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Shopify / eCommerce card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="card-surface rounded-2xl p-7"
        >
          <div className="mb-5 flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-emerald" />
            <h3 className="font-display text-xl text-ink dark:text-paper">Shopify &amp; eCommerce UX</h3>
          </div>
          <p className="mb-6 text-sm leading-relaxed text-muted-light dark:text-muted">
            I like this space because the goal is never ambiguous: does the page help someone find
            and buy the thing they came for. I'm learning it hands-on, store by store.
          </p>
          <ul className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {shopifyFocus.map((s) => (
              <li key={s} className="flex items-center gap-2 rounded-lg bg-paper dark:bg-ink px-3 py-2.5 font-mono text-xs text-ink dark:text-paper border border-paper-line dark:border-ink-line">
                <span className="h-1.5 w-1.5 flex-shrink-0 rounded-full bg-emerald" />
                {s}
              </li>
            ))}
          </ul>
        </motion.div>

        {/* AI/ML roadmap card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="card-surface rounded-2xl p-7"
        >
          <div className="mb-5 flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-indigo" />
            <h3 className="font-display text-xl text-ink dark:text-paper">AI / ML Roadmap</h3>
          </div>
          <p className="mb-6 text-sm leading-relaxed text-muted-light dark:text-muted">
            My AI/ML learning follows the order things actually get used in: fundamentals first,
            then retrieval and agents, then the ops layer that makes it production-ready.
          </p>
          <ul className="space-y-3">
            {learningRoadmap.map((item) => (
              <li key={item.area} className="flex items-start justify-between gap-3 border-b border-paper-line dark:border-ink-line pb-3 last:border-0 last:pb-0">
                <div>
                  <p className="text-sm font-medium text-ink dark:text-paper">{item.area}</p>
                  <p className="text-xs text-muted mt-0.5">{item.detail}</p>
                </div>
                <span className={`flex-shrink-0 inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 font-mono text-[10px] text-paper dark:text-ink ${stageColor[item.stage]}`}>
                  {item.stage}
                </span>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  )
}
