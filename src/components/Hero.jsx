import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { profile } from '../data.js'

const codeLines = [
  { indent: 0, text: 'const engineer = {' },
  { indent: 1, text: `name: "${profile.name}",` },
  { indent: 1, text: `role: [${profile.roles.map((r) => `"${r}"`).join(', ')}],` },
  { indent: 1, text: `based_in: "${profile.location}",` },
  { indent: 1, text: `status: "${profile.status.toLowerCase().replace(/ /g, '_')}",` },
  { indent: 1, text: 'stack: ["React", "Python", "SQL"],' },
  { indent: 0, text: '}' },
]

function useTypedLines(lines, speed = 18, lineDelay = 120) {
  const [rendered, setRendered] = useState([])
  const [done, setDone] = useState(false)

  useEffect(() => {
    let cancelled = false
    async function run() {
      for (let i = 0; i < lines.length; i++) {
        const full = lines[i].text
        for (let c = 1; c <= full.length; c++) {
          if (cancelled) return
          setRendered((prev) => {
            const next = [...prev]
            next[i] = full.slice(0, c)
            return next
          })
          await new Promise((r) => setTimeout(r, speed))
        }
        await new Promise((r) => setTimeout(r, lineDelay))
      }
      if (!cancelled) setDone(true)
    }
    run()
    return () => {
      cancelled = true
    }
  }, [])

  return { rendered, done }
}

export default function Hero() {
  const { rendered, done } = useTypedLines(codeLines)

  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center overflow-hidden pt-24 bg-grid-light dark:bg-grid-dark bg-grid"
    >
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-paper/40 to-paper dark:via-ink/40 dark:to-ink" />

      <div className="relative mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-14 px-6 py-16 lg:grid-cols-[1.1fr_0.9fr]">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-paper-line dark:border-ink-line bg-paper-soft/70 dark:bg-ink-soft/70 px-3.5 py-1.5">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald" />
            </span>
            <span className="font-mono text-xs text-muted">{profile.status}</span>
          </div>

          <h1 className="font-display text-[2.75rem] leading-[1.05] tracking-tight text-ink dark:text-paper sm:text-6xl lg:text-[3.4rem]">
            Sambhabi Mondal builds
            <span className="block text-emerald-dim dark:text-emerald">intelligence first,</span>
            interfaces second.
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-light dark:text-muted">
            {profile.tagline}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="rounded-full bg-ink dark:bg-emerald px-6 py-3 font-mono text-sm text-paper dark:text-ink transition-transform hover:-translate-y-0.5"
            >
              View projects →
            </a>
            <a
              href="#contact"
              className="rounded-full border border-paper-line dark:border-ink-line px-6 py-3 font-mono text-sm text-ink dark:text-paper transition-colors hover:border-emerald hover:text-emerald-dim dark:hover:text-emerald"
            >
              Get in touch
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut', delay: 0.15 }}
          className="relative"
        >
          <div className="card-surface rounded-2xl p-1 backdrop-blur-sm">
            <div className="flex items-center gap-1.5 border-b border-paper-line dark:border-ink-line px-4 py-3">
              <span className="h-2.5 w-2.5 rounded-full bg-[#F97066]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#F5B93E]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#3EB489]" />
              <span className="ml-3 font-mono text-xs text-muted">profile.js</span>
            </div>
            <pre className="min-h-[220px] overflow-x-auto p-5 font-mono text-[13px] leading-7 text-ink dark:text-paper sm:text-sm">
              {rendered.map((line, i) => (
                <div key={i} style={{ paddingLeft: `${codeLines[i]?.indent * 16}px` }}>
                  <span dangerouslySetInnerHTML={{ __html: syntaxify(line || '') }} />
                  {i === rendered.length - 1 && !done && (
                    <span className="ml-0.5 inline-block h-4 w-2 translate-y-0.5 bg-emerald animate-blink" />
                  )}
                </div>
              ))}
              {done && <span className="ml-0.5 inline-block h-4 w-2 translate-y-0.5 bg-emerald animate-blink" />}
            </pre>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

function syntaxify(line) {
  // Split on quoted strings first so keyword/label rules never touch
  // the HTML we've already injected (which itself contains quotes/colons).
  const parts = line.split(/("(?:[^"\\]|\\.)*")/g)
  return parts
    .map((part, i) => {
      if (i % 2 === 1) {
        // odd indices are the quoted strings themselves
        return `<span class="text-emerald-dim dark:text-emerald">${part}</span>`
      }
      return part
        .replace(/^(const|let)\b/, '<span class="text-indigo">$1</span>')
        .replace(/([a-zA-Z_]+)(?=:)/g, '<span class="text-muted">$1</span>')
    })
    .join('')
}
