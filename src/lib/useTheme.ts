import { useState } from 'react'

export type Theme = 'light' | 'dark'

// Keep in sync with the inline script in index.html, which applies the
// initial theme before first paint.
const STORAGE_KEY = 'theme'

function getCurrentTheme(): Theme {
  return document.documentElement.classList.contains('dark') ? 'dark' : 'light'
}

export function useTheme() {
  const [theme, setTheme] = useState<Theme>(getCurrentTheme)

  function toggleTheme() {
    const next: Theme = theme === 'dark' ? 'light' : 'dark'
    document.documentElement.classList.toggle('dark', next === 'dark')
    try {
      localStorage.setItem(STORAGE_KEY, next)
    } catch {
      // Storage can be unavailable; the theme still applies for this visit.
    }
    setTheme(next)
  }

  return { theme, toggleTheme }
}
