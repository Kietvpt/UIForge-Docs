import React, { createContext, useContext, useEffect, useState } from 'react'
import { useThemeEngine } from '@kietvpt/uiforge-core/runtime'

export type ThemeMode = 'light' | 'dark'

interface ThemeContextValue {
  theme: ThemeMode
  toggleTheme: () => void
  setTheme: (theme: ThemeMode) => void
}

const ThemeContext = createContext<ThemeContextValue>({
  theme: 'light',
  toggleTheme: () => {},
  setTheme: () => {},
})

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<ThemeMode>(() => {
    try {
      const saved = localStorage.getItem('uiforge-docs-theme') as ThemeMode | null
      if (saved === 'light' || saved === 'dark') return saved
      return 'light'
    } catch {
      return 'light'
    }
  })

  useEffect(() => {
    const root = document.documentElement
    root.classList.toggle('dark', theme === 'dark')
    root.setAttribute('data-theme', theme)
    root.setAttribute('data-uf-mode', theme)
    root.style.colorScheme = theme
    try {
      useThemeEngine.getState().updateTheme({ mode: theme })
      localStorage.setItem('uiforge-docs-theme', theme)
    } catch {
      // ignore storage errors
    }
  }, [theme])

  const setTheme = (t: ThemeMode) => setThemeState(t)
  const toggleTheme = () => setThemeState((prev) => (prev === 'dark' ? 'light' : 'dark'))

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}

export function useTheme() {
  return useContext(ThemeContext)
}
