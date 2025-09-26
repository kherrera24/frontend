import { useCallback, useEffect, useState } from 'react'

export function useThemeTransition() {
  const [isDark, setIsDark] = useState(false)
  const [isTransitioning, setIsTransitioning] = useState(false)

  useEffect(() => {
    const saved = typeof window !== 'undefined' ? localStorage.getItem('theme') : null
    const prefersDark = typeof window !== 'undefined' && window.matchMedia?.('(prefers-color-scheme: dark)').matches
    const initialDark = saved ? saved === 'dark' : prefersDark
    setIsDark(initialDark)
    if (typeof document !== 'undefined') {
      document.documentElement.classList.toggle('dark', initialDark)
    }
  }, [])

  const handleToggleDarkMode = useCallback(() => {
    setIsTransitioning(true)
    setIsDark(prev => {
      const next = !prev
      localStorage.setItem('theme', next ? 'dark' : 'light')
      if (typeof document !== 'undefined') {
        document.documentElement.classList.toggle('dark', next)
      }
      return next
    })
    // duración del cross-fade
    window.setTimeout(() => setIsTransitioning(false), 400)
  }, [])

  return { isDark, isTransitioning, handleToggleDarkMode }
}
