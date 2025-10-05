import { useEffect, useState } from 'react'

export default function DarkModeToggle() {
  const [enabled, setEnabled] = useState(() => localStorage.getItem('theme') === 'dark')

  useEffect(() => {
    const root = document.documentElement
    if (enabled) {
      root.classList.add('dark')
      localStorage.setItem('theme', 'dark')
    } else {
      root.classList.remove('dark')
      localStorage.setItem('theme', 'light')
    }
  }, [enabled])

  return (
    <button
      onClick={() => setEnabled((v) => !v)}
      className="text-sm border px-2 py-1 rounded"
      title="Toggle dark mode"
    >
      {enabled ? 'Light' : 'Dark'}
    </button>
  )
}


