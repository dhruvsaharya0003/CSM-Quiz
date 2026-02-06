import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Trophy, RotateCcw, ChevronDown, ChevronUp, CheckCircle2, XCircle, Sparkles, Send } from 'lucide-react'
import { useTheme } from '../context/ThemeContext'
import { submitScore } from '../services/api'
import ThemeToggle from '../components/ThemeToggle'
import DifficultyBadge from '../components/DifficultyBadge'

function getGrade(score, total) {
  const pct = (score / total) * 100
  if (pct >= 90) return { grade: 'A+', emoji: '🏆', label: 'Outstanding!', color: 'text-yellow-400' }
  if (pct >= 80) return { grade: 'A', emoji: '🌟', label: 'Excellent!', color: 'text-emerald-400' }
  if (pct >= 70) return { grade: 'B', emoji: '💪', label: 'Great job!', color: 'text-blue-400' }
  if (pct >= 60) return { grade: 'C', emoji: '👍', label: 'Good effort!', color: 'text-cyan-400' }
  if (pct >= 50) return { grade: 'D', emoji: '📚', label: 'Keep learning!', color: 'text-amber-400' }
  return { grade: 'F', emoji: '🔄', label: 'Try again!', color: 'text-rose-400' }
}

export default function ResultsPage() {
  const navigate = useNavigate()
  const { isDark } = useTheme()
  const [results, setResults] = useState(null)
  const [showWrong, setShowWrong] = useState(true)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [submitError, setSubmitError] = useState(null)

  useEffect(() => {
    const data = sessionStorage.getItem('atlan-csm-results')
    if (!data) {
      navigate('/')
      return
    }
    setResults(JSON.parse(data))
  }, [navigate])

  if (!results) return null

  const { playerName, answers, difficultyStats, totalScore, totalAnswered } = results
  const grade = getGrade(totalScore, totalAnswered)
  const wrongAnswers = answers.filter(a => !a.isCorrect)
  const pct = Math.round((totalScore / totalAnswered) * 100)

  const handleSubmitScore = async () => {
    setIsSubmitting(true)
    setSubmitError(null)
    try {
      await submitScore({
        name: playerName,
        score: totalScore,
        total: totalAnswered,
        breakdown: difficultyStats,
        date: new Date().toISOString(),
      })
      setSubmitted(true)
    } catch (err) {
      setSubmitError(err.message)
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleTryAgain = () => {
    sessionStorage.removeItem('atlan-csm-results')
    navigate('/')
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
        <ThemeToggle />
      </header>

      <main className="flex-1 flex items-start justify-center px-4 pt-2 pb-12">
        <div className="w-full max-w-2xl animate-fade-in">
          {/* Score Card */}
          <div className={`text-center p-8 rounded-2xl border mb-6 ${isDark ? 'bg-atlan-dark-secondary border-atlan-dark-border' : 'bg-white border-atlan-light-border'}`}>
            <div className="text-5xl mb-3">{grade.emoji}</div>
            <h1 className={`text-3xl font-extrabold mb-1 ${isDark ? 'text-white' : 'text-atlan-text-light'}`}>
              {totalScore}/{totalAnswered}
            </h1>
            <p className={`text-lg font-semibold ${grade.color} mb-1`}>{grade.label}</p>
            <p className={`text-sm ${isDark ? 'text-atlan-text-dark-secondary' : 'text-atlan-text-light-secondary'}`}>
              {pct}% correct — Grade: {grade.grade}
            </p>

            {/* Score Bar */}
            <div className="mt-6 max-w-xs mx-auto">
              <div className={`w-full h-3 rounded-full overflow-hidden ${isDark ? 'bg-atlan-dark-tertiary' : 'bg-atlan-light-tertiary'}`}>
                <div
                  className="h-full rounded-full bg-gradient-to-r from-atlan-primary to-atlan-accent transition-all duration-1000 ease-out"
                  style={{ width: `${pct}%` }}
                />
              </div>
            </div>
          </div>

          {/* Breakdown */}
          <div className={`p-6 rounded-2xl border mb-6 ${isDark ? 'bg-atlan-dark-secondary border-atlan-dark-border' : 'bg-white border-atlan-light-border'}`}>
            <h2 className={`text-base font-semibold mb-4 ${isDark ? 'text-white' : 'text-atlan-text-light'}`}>
              Score Breakdown
            </h2>
            <div className="space-y-3">
              {['beginner', 'intermediate', 'advanced'].map(level => {
                const stats = difficultyStats[level]
                if (stats.asked === 0) return null
                const levelPct = Math.round((stats.correct / stats.asked) * 100)
                return (
                  <div key={level} className="flex items-center gap-3">
                    <DifficultyBadge difficulty={level} />
                    <div className="flex-1">
                      <div className={`flex justify-between text-sm mb-1 ${isDark ? 'text-atlan-text-dark' : 'text-atlan-text-light'}`}>
                        <span>{stats.correct}/{stats.asked}</span>
                        <span>{levelPct}%</span>
                      </div>
                      <div className={`w-full h-1.5 rounded-full overflow-hidden ${isDark ? 'bg-atlan-dark-tertiary' : 'bg-atlan-light-tertiary'}`}>
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-atlan-primary to-atlan-accent transition-all duration-700"
                          style={{ width: `${levelPct}%` }}
                        />
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-3 mb-6">
            {!submitted ? (
              <button
                onClick={handleSubmitScore}
                disabled={isSubmitting}
                className="flex-1 flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-atlan-primary to-atlan-accent hover:from-atlan-primary-light transition-all shadow-lg shadow-atlan-primary/25"
              >
                <Send size={16} />
                {isSubmitting ? 'Submitting...' : 'Submit to Leaderboard'}
              </button>
            ) : (
              <button
                onClick={() => navigate('/leaderboard')}
                className="flex-1 flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-emerald-500 to-emerald-600 transition-all"
              >
                <Trophy size={16} />
                View Leaderboard
              </button>
            )}
            <button
              onClick={handleTryAgain}
              className={`flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold border transition-all ${isDark ? 'border-atlan-dark-border text-atlan-text-dark hover:bg-atlan-dark-tertiary' : 'border-atlan-light-border text-atlan-text-light hover:bg-atlan-light-tertiary'}`}
            >
              <RotateCcw size={16} />
              Try Again
            </button>
          </div>
          {submitError && (
            <p className="text-atlan-error text-sm text-center mb-4">{submitError}</p>
          )}

          {/* Wrong Answers Review */}
          {wrongAnswers.length > 0 && (
            <div className={`rounded-2xl border overflow-hidden ${isDark ? 'bg-atlan-dark-secondary border-atlan-dark-border' : 'bg-white border-atlan-light-border'}`}>
              <button
                onClick={() => setShowWrong(!showWrong)}
                className={`w-full flex items-center justify-between p-5 text-left ${isDark ? 'hover:bg-atlan-dark-tertiary' : 'hover:bg-atlan-light-tertiary'} transition-colors`}
              >
                <h2 className={`text-base font-semibold ${isDark ? 'text-white' : 'text-atlan-text-light'}`}>
                  Review Incorrect Answers ({wrongAnswers.length})
                </h2>
                {showWrong ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
              </button>

              {showWrong && (
                <div className={`border-t ${isDark ? 'border-atlan-dark-border' : 'border-atlan-light-border'}`}>
                  {wrongAnswers.map((answer, index) => (
                    <div
                      key={index}
                      className={`p-5 ${index < wrongAnswers.length - 1 ? `border-b ${isDark ? 'border-atlan-dark-border' : 'border-atlan-light-border'}` : ''} animate-slide-in`}
                      style={{ animationDelay: `${index * 50}ms` }}
                    >
                      <div className="flex items-start gap-2 mb-3">
                        <DifficultyBadge difficulty={answer.difficulty} />
                        <span className={`text-xs ${isDark ? 'text-atlan-text-dark-secondary' : 'text-atlan-text-light-secondary'}`}>
                          {answer.topic}
                        </span>
                      </div>
                      <p className={`text-sm font-medium mb-3 ${isDark ? 'text-atlan-text-dark' : 'text-atlan-text-light'}`}>
                        {answer.question}
                      </p>
                      <div className="space-y-1.5 mb-3">
                        <div className="flex items-center gap-2">
                          <XCircle size={14} className="text-atlan-error shrink-0" />
                          <span className="text-sm text-atlan-error">
                            Your answer: {answer.selectedAnswer}
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <CheckCircle2 size={14} className="text-atlan-success shrink-0" />
                          <span className="text-sm text-atlan-success">
                            Correct: {answer.correctAnswer}
                          </span>
                        </div>
                      </div>
                      <p className={`text-xs leading-relaxed ${isDark ? 'text-atlan-text-dark-secondary' : 'text-atlan-text-light-secondary'}`}>
                        {answer.explanation}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {wrongAnswers.length === 0 && (
            <div className={`text-center p-6 rounded-2xl border ${isDark ? 'bg-atlan-dark-secondary border-atlan-dark-border' : 'bg-white border-atlan-light-border'}`}>
              <div className="text-4xl mb-2">🎉</div>
              <p className={`text-sm font-medium ${isDark ? 'text-atlan-text-dark' : 'text-atlan-text-light'}`}>
                Perfect score — no wrong answers to review!
              </p>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}
