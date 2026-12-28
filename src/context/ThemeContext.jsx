import {
  createContext,
  useContext,
  useState,
  useEffect,
  useLayoutEffect
} from 'react'

const ThemeContext = createContext(null)

const STORAGE_KEY = 'portfolio-theme'

// Determine the initial theme
function getInitialTheme() {
  try {
    const savedTheme = localStorage.getItem(STORAGE_KEY)

    if (savedTheme === 'light' || savedTheme === 'dark') {
      return savedTheme
    }
  } catch {
    // Continue if localStorage is unavailable
  }

  return window.matchMedia('(prefers-color-scheme: dark)').matches
    ? 'dark'
    : 'light'
}

// Theme provider
export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(getInitialTheme)

  // Apply the selected theme to the document
  useLayoutEffect(() => {
    const root = document.documentElement

    root.setAttribute('data-theme', theme)
    root.setAttribute('data-bs-theme', theme)
  }, [theme])

  // Listen for system theme changes
  useEffect(() => {
    const mediaQuery = window.matchMedia(
      '(prefers-color-scheme: dark)'
    )

    function handleSystemThemeChange(event) {
      try {
        const savedTheme = localStorage.getItem(STORAGE_KEY)

        if (savedTheme === 'light' || savedTheme === 'dark') {
          return
        }
      } catch {
        // Continue if localStorage is unavailable
      }

      setTheme(event.matches ? 'dark' : 'light')
    }

    mediaQuery.addEventListener('change', handleSystemThemeChange)

    return () => {
      mediaQuery.removeEventListener(
        'change',
        handleSystemThemeChange
      )
    }
  }, [])

  // Switch between light and dark mode
  function toggleTheme() {
    const nextTheme = theme === 'light' ? 'dark' : 'light'

    setTheme(nextTheme)

    try {
      localStorage.setItem(STORAGE_KEY, nextTheme)
    } catch {
      // Theme switching still works without localStorage
    }
  }

  return (
    <ThemeContext.Provider
      value={{
        theme,
        toggleTheme,
        isDark: theme === 'dark'
      }}
    >
      {children}
    </ThemeContext.Provider>
  )
}

// Custom hook for accessing the theme
export function useTheme() {
  const context = useContext(ThemeContext)

  if (!context) {
    throw new Error(
      'useTheme must be used within a ThemeProvider'
    )
  }

  return context
}