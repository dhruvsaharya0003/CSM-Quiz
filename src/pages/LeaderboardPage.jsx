import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft, Trophy, Medal, Loader2, RefreshCw, Sparkles } from 'lucide-react'
import { useTheme } from '../context/ThemeContext'
import { getLeaderboard } from '../services/api'
import ThemeToggle from '../components/ThemeToggle'

export default function LeaderboardPage() {
  const navigate = useNavigate()
  const { isDark } = useTheme()
  const [entries, setEntries] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState(null)
  const [sortBy, setSortBy] = useState('score') // 'score' or 'date'

  const fetchData = async () => {
    setIsLoading(true)
    setError(null)
    try {
      const data = await getLeaderboard()
      setEntries(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    fetchData()
  }, [])

  const sorted = [...entries].sort((a, b) => {
    if (sortBy === 'score') return b.score - a.score || new Date(b.date) - new Date(a.date)
    return new Date(b.date) - new Date(a.date)
  })

  const getRankIcon = (index) => {
    if (index === 0) return <Trophy size={16} className="text-yellow-400" />
    if (index === 1) return <Medal size={16} className="text-gray-300" />
    if (index === 2) return <Medal size={16} className="text-amber-600" />
    return <span className={`text-xs font-semibold ${isDark ? 'text-atlan-text-dark-secondary' : 'text-atlan-text-light-secondary'}`}>{index + 1}</span>
  }

  return (
    <div className={`min-h-screen flex flex-col ${isDark ? 'bg-atlan-dark' : 'bg-atlan-light'}`}>
      <header className="flex justify-between items-center p-4 md:p-6">
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate('/')}
            className={`p-2 rounded-lg transition-colors ${isDark ? 'hover:bg-atlan-dark-tertiary text-atlan-text-dark-secondary' : 'hover:bg-atlan-light-tertiary text-atlan-text-light-secondary'}`}
          >
            <ArrowLeft size={18} />
          </button>
          <div className="flex items-center gap-2">
            <Sparkles size={20} className="text-atlan-primary" />
            <span className={`text-sm font-semibold ${isDark ? 'text-atlan-text-dark-secondary' : 'text-atlan-text-light-secondary'}`}>
              Atlan CSM Academy
            </span>
          </div>
        </div>
        <ThemeToggle />
      </header>

      <main className="flex-1 flex items-start justify-center px-4 pt-2 pb-12">
        <div className="w-full max-w-2xl animate-fade-in">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className={`text-2xl font-extrabold ${isDark ? 'text-white' : 'text-atlan-text-light'}`}>
                Leaderboard
              </h1>
              <p className={`text-sm ${isDark ? 'text-atlan-text-dark-secondary' : 'text-atlan-text-light-secondary'}`}>
                Top CSM Academy performers
              </p>
            </div>
            <button
              onClick={fetchData}
              disabled={isLoading}
              className={`p-2 rounded-lg transition-colors ${isDark ? 'hover:bg-atlan-dark-tertiary text-atlan-text-dark-secondary' : 'hover:bg-atlan-light-tertiary text-atlan-text-light-secondary'}`}
            >
              <RefreshCw size={16} className={isLoading ? 'animate-spin' : ''} />
            </button>
          </div>

          {/* Sort tabs */}
          <div className={`flex gap-1 p-1 rounded-xl mb-6 ${isDark ? 'bg-atlan-dark-secondary' : 'bg-atlan-light-tertiary'}`}>
            {[
              { key: 'score', label: 'By Score' },
              { key: 'date', label: 'By Date' },
            ].map(({ key, label }) => (
              <button
                key={key}
                onClick={() => setSortBy(key)}
                className={`
                  flex-1 py-2 px-4 rounded-lg text-sm font-medium transition-all
                  ${sortBy === key
                    ? `${isDark ? 'bg-atlan-dark-tertiary text-white' : 'bg-white text-atlan-text-light shadow-sm'}`
                    : `${isDark ? 'text-atlan-text-dark-secondary hover:text-atlan-text-dark' : 'text-atlan-text-light-secondary hover:text-atlan-text-light'}`
                  }
                `}
              >
                {label}
              </button>
            ))}
          </div>

          {/* Loading */}
          {isLoading && (
            <div className="flex items-center justify-center py-16">
              <Loader2 size={28} className="animate-spin text-atlan-primary" />
            </div>
          )}

          {/* Error */}
          {error && !isLoading && (
            <div className="text-center py-12">
              <p className={`text-sm mb-3 ${isDark ? 'text-atlan-text-dark-secondary' : 'text-atlan-text-light-secondary'}`}>
                {error}
              </p>
              <button
                onClick={fetchData}
                className="px-4 py-2 rounded-lg bg-atlan-primary text-white text-sm font-medium hover:bg-atlan-primary-light transition-colors"
              >
                Retry
              </button>
            </div>
          )}

          {/* Empty */}
          {!isLoading && !error && sorted.length === 0 && (
            <div className={`text-center py-16 rounded-2xl border ${isDark ? 'bg-atlan-dark-secondary border-atlan-dark-border' : 'bg-white border-atlan-light-border'}`}>
              <Trophy size={36} className={`mx-auto mb-3 ${isDark ? 'text-atlan-text-dark-secondary' : 'text-atlan-text-light-secondary'}`} />
              <p className={`text-sm font-medium mb-1 ${isDark ? 'text-atlan-text-dark' : 'text-atlan-text-light'}`}>
                No scores yet
              </p>
              <p className={`text-xs ${isDark ? 'text-atlan-text-dark-secondary' : 'text-atlan-text-light-secondary'}`}>
                Be the first to complete the quiz!
              </p>
            </div>
          )}

          {/* Leaderboard Table */}
          {!isLoading && !error && sorted.length > 0 && (
            <div className={`rounded-2xl border overflow-hidden ${isDark ? 'bg-atlan-dark-secondary border-atlan-dark-border' : 'bg-white border-atlan-light-border'}`}>
              {/* Header */}
              <div className={`grid grid-cols-[3rem_1fr_5rem_7rem] md:grid-cols-[3rem_1fr_5rem_8rem] gap-2 px-4 py-3 text-xs font-semibold uppercase tracking-wide ${isDark ? 'text-atlan-text-dark-secondary border-b border-atlan-dark-border' : 'text-atlan-text-light-secondary border-b border-atlan-light-border'}`}>
                <div className="text-center">#</div>
                <div>Name</div>
                <div className="text-center">Score</div>
                <div className="text-right">Date</div>
              </div>

              {/* Rows */}
              {sorted.map((entry, index) => (
                <div
                  key={index}
                  className={`
                    grid grid-cols-[3rem_1fr_5rem_7rem] md:grid-cols-[3rem_1fr_5rem_8rem] gap-2 px-4 py-3 items-center
                    animate-slide-in transition-colors
                    ${index < sorted.length - 1 ? `border-b ${isDark ? 'border-atlan-dark-border/50' : 'border-atlan-light-border/50'}` : ''}
                    ${isDark ? 'hover:bg-atlan-dark-tertiary/50' : 'hover:bg-atlan-light-tertiary/50'}
                    ${index < 3 ? (isDark ? 'bg-atlan-dark-tertiary/20' : 'bg-atlan-light-tertiary/30') : ''}
                  `}
                  style={{ animationDelay: `${index * 30}ms` }}
                >
                  <div className="flex items-center justify-center w-8 h-8 mx-auto">
                    {getRankIcon(index)}
                  </div>
                  <div className={`font-medium text-sm truncate ${isDark ? 'text-atlan-text-dark' : 'text-atlan-text-light'}`}>
                    {entry.name}
                  </div>
                  <div className="text-center">
                    <span className={`text-sm font-semibold ${isDark ? 'text-white' : 'text-atlan-text-light'}`}>
                      {entry.score}
                    </span>
                    <span className={`text-xs ${isDark ? 'text-atlan-text-dark-secondary' : 'text-atlan-text-light-secondary'}`}>
                      /{entry.total}
                    </span>
                  </div>
                  <div className={`text-right text-xs ${isDark ? 'text-atlan-text-dark-secondary' : 'text-atlan-text-light-secondary'}`}>
                    {new Date(entry.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Back to quiz button */}
          <div className="mt-6 text-center">
            <button
              onClick={() => navigate('/')}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-atlan-primary to-atlan-accent text-white text-sm font-semibold hover:from-atlan-primary-light transition-all shadow-lg shadow-atlan-primary/25"
            >
              Take the Quiz
            </button>
          </div>
        </div>
      </main>
    </div>
  )
}
