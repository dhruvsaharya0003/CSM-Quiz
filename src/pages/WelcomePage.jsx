import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Play, Trophy, BookOpen, Sparkles } from 'lucide-react'
import { useTheme } from '../context/ThemeContext'
import ThemeToggle from '../components/ThemeToggle'

export default function WelcomePage() {
  const [name, setName] = useState('')
  const navigate = useNavigate()
  const { isDark } = useTheme()

  const handleStart = (e) => {
    e.preventDefault()
    if (name.trim()) {
      sessionStorage.setItem('atlan-csm-player', name.trim())
      navigate('/quiz')
    }
  }

  return (
    <div className={`min-h-screen flex flex-col ${isDark ? 'bg-atlan-dark' : 'bg-atlan-light'}`}>
      {/* Header */}
      <header className="flex justify-between items-center p-4 md:p-6">
        <div className="flex items-center gap-2">
          <Sparkles size={20} className="text-atlan-primary" />
          <span className={`text-sm font-semibold ${isDark ? 'text-atlan-text-dark-secondary' : 'text-atlan-text-light-secondary'}`}>
            Atlan CSM Academy
          </span>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate('/leaderboard')}
            className={`
              flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-all
              ${isDark
                ? 'text-atlan-text-dark-secondary hover:text-atlan-text-dark hover:bg-atlan-dark-tertiary'
                : 'text-atlan-text-light-secondary hover:text-atlan-text-light hover:bg-atlan-light-tertiary'
              }
            `}
          >
            <Trophy size={16} />
            Leaderboard
          </button>
          <ThemeToggle />
        </div>
      </header>

      {/* Main */}
      <main className="flex-1 flex items-center justify-center px-4 pb-12">
        <div className="w-full max-w-lg animate-fade-in">
          {/* Hero */}
          <div className="text-center mb-10">
            <div className={`
              inline-flex items-center justify-center w-16 h-16 rounded-2xl mb-6
              bg-gradient-to-br from-atlan-primary to-atlan-accent shadow-lg
              ${isDark ? 'shadow-atlan-primary/20' : 'shadow-atlan-primary/30'}
            `}>
              <BookOpen size={28} className="text-white" />
            </div>
            <h1 className={`text-4xl md:text-5xl font-extrabold mb-3 ${isDark ? 'text-white' : 'text-atlan-text-light'}`}>
              Atlan CSM Academy
            </h1>
            <p className={`text-lg ${isDark ? 'text-atlan-text-dark-secondary' : 'text-atlan-text-light-secondary'}`}>
              Test your data industry knowledge
            </p>
          </div>

          {/* Info cards */}
          <div className="grid grid-cols-3 gap-3 mb-8">
            {[
              { label: '30', sub: 'Questions' },
              { label: '3', sub: 'Levels' },
              { label: 'AI', sub: 'Generated' },
            ].map(({ label, sub }) => (
              <div
                key={sub}
                className={`
                  text-center py-3 px-2 rounded-xl border
                  ${isDark
                    ? 'bg-atlan-dark-secondary border-atlan-dark-border'
                    : 'bg-white border-atlan-light-border'
                  }
                `}
              >
                <div className={`text-xl font-bold ${isDark ? 'text-white' : 'text-atlan-text-light'}`}>{label}</div>
                <div className={`text-xs ${isDark ? 'text-atlan-text-dark-secondary' : 'text-atlan-text-light-secondary'}`}>{sub}</div>
              </div>
            ))}
          </div>

          {/* Form */}
          <form onSubmit={handleStart} className="space-y-4">
            <div>
              <label
                htmlFor="playerName"
                className={`block text-sm font-medium mb-2 ${isDark ? 'text-atlan-text-dark' : 'text-atlan-text-light'}`}
              >
                Your Name
              </label>
              <input
                id="playerName"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your name"
                className={`
                  w-full px-4 py-3 rounded-xl border text-base transition-all duration-200
                  focus:outline-none focus:ring-2 focus:ring-atlan-primary/50
                  ${isDark
                    ? 'bg-atlan-dark-secondary border-atlan-dark-border text-white placeholder-atlan-text-dark-secondary'
                    : 'bg-white border-atlan-light-border text-atlan-text-light placeholder-atlan-text-light-secondary'
                  }
                `}
                autoFocus
              />
            </div>
            <button
              type="submit"
              disabled={!name.trim()}
              className={`
                w-full flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl
                text-base font-semibold text-white transition-all duration-200
                bg-gradient-to-r from-atlan-primary to-atlan-accent
                hover:from-atlan-primary-light hover:to-atlan-accent
                disabled:opacity-40 disabled:cursor-not-allowed
                shadow-lg shadow-atlan-primary/25 hover:shadow-atlan-primary/40
              `}
            >
              <Play size={18} />
              Start Quiz
            </button>
          </form>

          {/* Difficulty explanation */}
          <div className={`mt-8 p-4 rounded-xl border ${isDark ? 'bg-atlan-dark-secondary border-atlan-dark-border' : 'bg-white border-atlan-light-border'}`}>
            <h3 className={`text-sm font-semibold mb-2 ${isDark ? 'text-atlan-text-dark' : 'text-atlan-text-light'}`}>
              How it works
            </h3>
            <ul className={`text-xs space-y-1.5 ${isDark ? 'text-atlan-text-dark-secondary' : 'text-atlan-text-light-secondary'}`}>
              <li>Start with Beginner questions — score 4/5 to advance</li>
              <li>Move to Intermediate — score 8/10 to reach Advanced</li>
              <li>Complete all 30 questions to get your final score</li>
              <li>Questions are AI-generated, so every quiz is unique</li>
            </ul>
          </div>
        </div>
      </main>
    </div>
  )
}
