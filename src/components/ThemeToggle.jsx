import { Moon, Sun } from 'lucide-react'
import { useTheme } from '../context/ThemeContext'

export default function ThemeToggle() {
  const { isDark, toggleTheme } = useTheme()

  return (
    <button
      onClick={toggleTheme}
      className={`
        p-2 rounded-lg transition-all duration-200
        ${isDark
          ? 'bg-atlan-dark-tertiary hover:bg-atlan-dark-border text-atlan-text-dark-secondary hover:text-atlan-text-dark'
          : 'bg-atlan-light-tertiary hover:bg-atlan-light-border text-atlan-text-light-secondary hover:text-atlan-text-light'
        }
      `}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
    >
      {isDark ? <Sun size={18} /> : <Moon size={18} />}
    </button>
  )
}
