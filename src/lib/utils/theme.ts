export type Theme = 'light' | 'dark' | 'system'

const THEME_STORAGE_KEY = 'theme'

export const getStoredTheme = (): Theme => {
  if (typeof window === 'undefined') return 'system'
  const stored = localStorage.getItem(THEME_STORAGE_KEY) as Theme | null
  return stored || 'system'
}

export const setStoredTheme = (theme: Theme): void => {
  if (typeof window === 'undefined') return
  localStorage.setItem(THEME_STORAGE_KEY, theme)
}

export const getSystemTheme = (): 'light' | 'dark' => {
  if (typeof window === 'undefined') return 'light'
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

export const getEffectiveTheme = (theme: Theme): 'light' | 'dark' => {
  if (theme === 'system') {
    return getSystemTheme()
  }
  return theme
}

export const applyTheme = (theme: Theme): void => {
  if (typeof document === 'undefined') return

  const effectiveTheme = getEffectiveTheme(theme)
  const root = document.documentElement

  if (effectiveTheme === 'dark') {
    root.classList.add('dark')
  } else {
    root.classList.remove('dark')
  }
}

export const initializeTheme = (): Theme => {
  const theme = getStoredTheme()
  applyTheme(theme)
  return theme
}

export const getThemeInitScript = (): string => {
  return `
    (function() {
      try {
        const theme = localStorage.getItem('theme') || 'system';
        const getSystemTheme = () => {
          return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
        };
        const effectiveTheme = theme === 'system' ? getSystemTheme() : theme;
        const root = document.documentElement;
        
        if (effectiveTheme === 'dark') {
          root.classList.add('dark');
        } else {
          root.classList.remove('dark');
        }
      } catch (error) {
        console.error('Theme initialization failed:', error);
      }
    })();
  `.trim()
}
