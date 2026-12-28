import { useTheme } from '../context/ThemeContext'

function ThemeToggle() {
  const { isDark, toggleTheme } = useTheme()

  return (
    <button
      type="button"
      className={`theme-toggle ${isDark ? 'is-dark' : ''}`}
      onClick={toggleTheme}
      aria-label={
        isDark
          ? 'Switch to light mode'
          : 'Switch to dark mode'
      }
      title={
        isDark
          ? 'Switch to light mode'
          : 'Switch to dark mode'
      }
    >
      <span className="theme-toggle-icons">
        <i
          className="bi bi-sun-fill theme-sun"
          aria-hidden="true"
        />

        <i
          className="bi bi-moon-stars-fill theme-moon"
          aria-hidden="true"
        />
      </span>
    </button>
  )
}

export default ThemeToggle