'use client'

import { useEffect, useState } from 'react'

import {
  applyTheme,
  getEffectiveTheme,
  getStoredTheme,
  setStoredTheme,
  type Theme
} from '@/lib/utils/theme'

export const useTheme = () => {
  const [theme, setTheme] = useState<Theme>(() => {
    if (typeof window !== 'undefined') {
      return getStoredTheme()
    }
    return 'system'
  })

  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    const storedTheme = getStoredTheme()
    setTheme(storedTheme)
    applyTheme(storedTheme)
  }, [])

  useEffect(() => {
    if (!mounted) return

    applyTheme(theme)
    setStoredTheme(theme)

    if (theme === 'system') {
      const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')
      const handleChange = () => {
        applyTheme('system')
      }

      mediaQuery.addEventListener('change', handleChange)
      return () => {
        mediaQuery.removeEventListener('change', handleChange)
      }
    }
  }, [theme, mounted])

  const setThemeValue = (newTheme: Theme) => {
    setTheme(newTheme)
  }

  const effectiveTheme = getEffectiveTheme(theme)

  return {
    theme,
    setTheme: setThemeValue,
    effectiveTheme,
    mounted
  }
}
