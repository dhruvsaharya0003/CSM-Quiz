import { useTheme } from '../context/ThemeContext'

const badgeConfig = {
  beginner: {
    label: 'Beginner',
    darkBg: 'bg-emerald-500/15',
    darkText: 'text-emerald-400',
    darkBorder: 'border-emerald-500/30',
    lightBg: 'bg-emerald-50',
    lightText: 'text-emerald-700',
    lightBorder: 'border-emerald-200',
  },
  intermediate: {
    label: 'Intermediate',
    darkBg: 'bg-amber-500/15',
    darkText: 'text-amber-400',
    darkBorder: 'border-amber-500/30',
    lightBg: 'bg-amber-50',
    lightText: 'text-amber-700',
    lightBorder: 'border-amber-200',
  },
  advanced: {
    label: 'Advanced',
    darkBg: 'bg-rose-500/15',
    darkText: 'text-rose-400',
    darkBorder: 'border-rose-500/30',
    lightBg: 'bg-rose-50',
    lightText: 'text-rose-700',
    lightBorder: 'border-rose-200',
  },
}

export default function DifficultyBadge({ difficulty }) {
  const { isDark } = useTheme()
  const config = badgeConfig[difficulty]

  return (
    <span
      className={`
        inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold border
        ${isDark
          ? `${config.darkBg} ${config.darkText} ${config.darkBorder}`
          : `${config.lightBg} ${config.lightText} ${config.lightBorder}`
        }
      `}
    >
      {config.label}
    </span>
  )
}
