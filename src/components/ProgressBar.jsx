import { useTheme } from '../context/ThemeContext'

export default function ProgressBar({ current, total }) {
  const { isDark } = useTheme()
  const percentage = Math.round((current / total) * 100)

  return (
    <div className="w-full">
      <div className="flex justify-between items-center mb-1.5">
        <span className={`text-xs font-medium ${isDark ? 'text-atlan-text-dark-secondary' : 'text-atlan-text-light-secondary'}`}>
          Progress
        </span>
        <span className={`text-xs font-medium ${isDark ? 'text-atlan-text-dark-secondary' : 'text-atlan-text-light-secondary'}`}>
          {current}/{total}
        </span>
      </div>
      <div className={`w-full h-2 rounded-full overflow-hidden ${isDark ? 'bg-atlan-dark-tertiary' : 'bg-atlan-light-tertiary'}`}>
        <div
          className="h-full rounded-full bg-gradient-to-r from-atlan-primary to-atlan-accent transition-all duration-500 ease-out"
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  )
}
