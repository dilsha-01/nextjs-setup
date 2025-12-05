'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'


import { useTheme } from '@/lib/hooks/useTheme'

const Navbar = () => {
  const [isThemeMenuOpen, setIsThemeMenuOpen] = useState(false)

  const themeMenuRef = useRef<HTMLDivElement>(null)
  const { theme, setTheme } = useTheme();

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (themeMenuRef.current && !themeMenuRef.current.contains(event.target as Node)) {
        setIsThemeMenuOpen(false)
      }
    }

    if (isThemeMenuOpen ) {
      document.addEventListener('mousedown', handleClickOutside)
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [ isThemeMenuOpen])


  const toggleThemeMenu = () => {
    setIsThemeMenuOpen(!isThemeMenuOpen)
  }


  const handleThemeChange = (newTheme: 'light' | 'dark' | 'system') => {
    setTheme(newTheme)
    setIsThemeMenuOpen(false)
  }

  return (
    <div className="sticky top-0 z-40 flex h-16 shrink-0 items-center gap-x-4 border-b border-gray-200 bg-white px-4 shadow-xs sm:gap-x-6 sm:px-6 lg:px-8 dark:border-white/10 dark:bg-gray-900 dark:shadow-none">
      <Link href="/" className="flex h-16 shrink-0 items-center lg:hidden">
        <img
          src="https://tailwindcss.com/plus-assets/img/logos/mark.svg?color=indigo&shade=600"
          alt="Your Company"
          className="h-8 w-auto dark:hidden"
        />
        <img
          src="https://tailwindcss.com/plus-assets/img/logos/mark.svg?color=indigo&shade=500"
          alt="Your Company"
          className="h-8 w-auto not-dark:hidden"
        />
      </Link>

      <div className="h-6 w-px bg-gray-200 lg:hidden dark:bg-white/10" />

      <div className="flex w-full items-center justify-end">

        <div className="flex items-center gap-x-4 lg:gap-x-8">
          <div className="relative" ref={ themeMenuRef }>
            <button
              type="button"
              onClick={ toggleThemeMenu }
              className="flex text-gray-400 hover:text-gray-500 dark:hover:text-white uppercase"
              aria-expanded={ isThemeMenuOpen }
              aria-haspopup="true"
            >
              <span className="sr-only">Toggle theme</span>
              { theme  }
            </button>

            { isThemeMenuOpen && (
              <div className="absolute right-0 z-50 mt-2 w-40 origin-top-right rounded-md bg-white py-2 shadow-lg outline-1 outline-gray-900/5 transition transition-discrete dark:bg-gray-800 dark:shadow-none dark:-outline-offset-1 dark:outline-white/10">
                <button
                  onClick={ () => handleThemeChange('light') }
                  className={ `flex w-full items-center gap-x-3 px-3 py-1 text-sm/6 hover:bg-gray-50 focus:bg-gray-50 focus:outline-hidden dark:hover:bg-white/5 dark:focus:bg-white/5 ${
                    theme === 'light'
                      ? 'bg-indigo-50 text-indigo-600 dark:bg-white/5 dark:text-indigo-400'
                      : 'text-gray-900 dark:text-white'
                  }` }
                >
                  <span>Light</span>
                </button>

                <button
                  onClick={ () => handleThemeChange('dark') }
                  className={ `flex w-full items-center gap-x-3 px-3 py-1 text-sm/6 hover:bg-gray-50 focus:bg-gray-50 focus:outline-hidden dark:hover:bg-white/5 dark:focus:bg-white/5 ${
                    theme === 'dark'
                      ? 'bg-indigo-50 text-indigo-600 dark:bg-white/5 dark:text-indigo-400'
                      : 'text-gray-900 dark:text-white'
                  }` }
                >
                  <span>Dark</span>
                </button>
                <button
                  onClick={ () => handleThemeChange('system') }
                  className={ `flex w-full items-center gap-x-3 px-3 py-1 text-sm/6 hover:bg-gray-50 focus:bg-gray-50 focus:outline-hidden dark:hover:bg-white/5 dark:focus:bg-white/5 ${
                    theme === 'system'
                      ? 'bg-indigo-50 text-indigo-600 dark:bg-white/5 dark:text-indigo-400'
                      : 'text-gray-900 dark:text-white'
                  }` }
                >
                  <span>System</span>
                </button>
              </div>
            ) }
          </div>
        </div>
      </div>
    </div>
  )
}

export default Navbar
