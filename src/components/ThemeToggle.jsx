import { useEffect, useState } from 'react'

export default function ThemeToggle() {
  const [dark, setDark] = useState(
    () => typeof document !== 'undefined' && document.documentElement.classList.contains('dark')
  )

  useEffect(() => {
    const root = document.documentElement
    if (dark) {
      root.classList.add('dark')
      localStorage.setItem('theme', 'dark')
    } else {
      root.classList.remove('dark')
      localStorage.setItem('theme', 'light')
    }
  }, [dark])

  return (
    <button
      onClick={() => setDark((d) => !d)}
      aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
      aria-pressed={dark}
      className="relative flex h-8 w-14 items-center rounded-full border border-paper-line dark:border-ink-line bg-paper-soft dark:bg-ink-soft px-1 transition-colors"
    >
      <span
        className={`flex h-6 w-6 items-center justify-center rounded-full bg-emerald text-ink text-[10px] font-mono transition-transform duration-300 ${
          dark ? 'translate-x-6' : 'translate-x-0'
        }`}
      >
        {dark ? '🌙' : '☀'}
      </span>
    </button>
  )
}
