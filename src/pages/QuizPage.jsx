import { useEffect, useState, useRef, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowRight, RotateCcw, Sparkles, CheckCircle2, XCircle, Loader2 } from 'lucide-react'
import { useTheme } from '../context/ThemeContext'
import { useQuiz } from '../hooks/useQuiz'
import ThemeToggle from '../components/ThemeToggle'
import DifficultyBadge from '../components/DifficultyBadge'
import ProgressBar from '../components/ProgressBar'

const TOTAL_QUESTIONS = 30
const PREFETCH_THRESHOLD = 2 // prefetch when queue has this many or fewer

export default function QuizPage() {
  const navigate = useNavigate()
  const { isDark } = useTheme()
  const {
    state,
    totalScore,
    totalAnswered,
    fetchQuestions,
    loadNextQuestion,
    selectAnswer,
    recordAnswer,
    setPlayerName,
    resetQuiz,
  } = useQuiz()

  const [isTransitioning, setIsTransitioning] = useState(false)
  const hasInitialized = useRef(false)
  const isFetching = useRef(false)

  // Initialize on mount
  useEffect(() => {
    const name = sessionStorage.getItem('atlan-csm-player')
    if (!name) {
      navigate('/')
      return
    }
    if (!hasInitialized.current) {
      hasInitialized.current = true
      setPlayerName(name)
      // Fetch initial beginner questions
      fetchQuestions('beginner', 5).then(() => {
        loadNextQuestion()
      })
    }
  }, [navigate, setPlayerName, fetchQuestions, loadNextQuestion])

  // Prefetch more questions when queue is running low
  const prefetchIfNeeded = useCallback(async () => {
    if (isFetching.current) return
    if (state.questionQueue.length <= PREFETCH_THRESHOLD && totalAnswered < TOTAL_QUESTIONS - 1) {
      isFetching.current = true
      try {
        await fetchQuestions(state.currentDifficulty, 5)
      } catch {
        // Error is handled by the reducer
      } finally {
        isFetching.current = false
      }
    }
  }, [state.questionQueue.length, state.currentDifficulty, totalAnswered, fetchQuestions])

  // Navigate to results when complete
  useEffect(() => {
    if (state.isComplete) {
      sessionStorage.setItem('atlan-csm-results', JSON.stringify({
        playerName: state.playerName,
        answers: state.answers,
        difficultyStats: state.difficultyStats,
        totalScore,
        totalAnswered,
      }))
      navigate('/results')
    }
  }, [state.isComplete, state.playerName, state.answers, state.difficultyStats, totalScore, totalAnswered, navigate])

  const currentQuestion = state.questions[state.questions.length - 1]

  const handleAnswer = (option) => {
    if (state.isAnswered) return
    selectAnswer(option)
    const isCorrect = option === currentQuestion.correct_answer
    recordAnswer(isCorrect, state.currentDifficulty)
    // Prefetch in background
    prefetchIfNeeded()
  }

  const handleNext = async () => {
    if (state.isComplete) return
    setIsTransitioning(true)

    // If queue is empty, we need to fetch
    if (state.questionQueue.length === 0) {
      isFetching.current = true
      try {
        await fetchQuestions(state.currentDifficulty, 5)
      } catch {
        // Error handled by reducer
      } finally {
        isFetching.current = false
      }
    }

    setTimeout(() => {
      loadNextQuestion()
      setIsTransitioning(false)
    }, 200)
  }

  const handleRetry = () => {
    resetQuiz()
    hasInitialized.current = false
    navigate('/')
  }

  const getOptionStyles = (option) => {
    if (!state.isAnswered) {
      return isDark
        ? 'bg-atlan-dark-secondary border-atlan-dark-border hover:border-atlan-primary/50 hover:bg-atlan-dark-tertiary cursor-pointer'
        : 'bg-white border-atlan-light-border hover:border-atlan-primary/50 hover:bg-atlan-light-tertiary cursor-pointer'
    }

    const isCorrect = option === currentQuestion.correct_answer
    const isSelected = option === state.selectedAnswer

    if (isCorrect) {
      return `border-atlan-success/60 ${isDark ? 'bg-emerald-500/10' : 'bg-emerald-50'} animate-pulse-success`
    }
    if (isSelected && !isCorrect) {
      return `border-atlan-error/60 ${isDark ? 'bg-red-500/10' : 'bg-red-50'} animate-pulse-error`
    }
    return isDark
      ? 'bg-atlan-dark-secondary/50 border-atlan-dark-border/50 opacity-50'
      : 'bg-white/50 border-atlan-light-border/50 opacity-50'
  }

  // Loading state
  if (state.isLoading && !currentQuestion) {
    return (
      <div className={`min-h-screen flex flex-col ${isDark ? 'bg-atlan-dark' : 'bg-atlan-light'}`}>
        <Header isDark={isDark} onRetry={handleRetry} />
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center animate-fade-in">
            <Loader2 size={40} className="animate-spin text-atlan-primary mx-auto mb-4" />
            <p className={`text-lg font-medium ${isDark ? 'text-atlan-text-dark' : 'text-atlan-text-light'}`}>
              Generating questions...
            </p>
            <p className={`text-sm mt-1 ${isDark ? 'text-atlan-text-dark-secondary' : 'text-atlan-text-light-secondary'}`}>
              AI is crafting your quiz
            </p>
          </div>
        </div>
      </div>
    )
  }

  // Error state
  if (state.error && !currentQuestion) {
    return (
      <div className={`min-h-screen flex flex-col ${isDark ? 'bg-atlan-dark' : 'bg-atlan-light'}`}>
        <Header isDark={isDark} onRetry={handleRetry} />
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center max-w-md px-4 animate-fade-in">
            <XCircle size={40} className="text-atlan-error mx-auto mb-4" />
            <p className={`text-lg font-medium mb-2 ${isDark ? 'text-atlan-text-dark' : 'text-atlan-text-light'}`}>
              Failed to load questions
            </p>
            <p className={`text-sm mb-6 ${isDark ? 'text-atlan-text-dark-secondary' : 'text-atlan-text-light-secondary'}`}>
              {state.error}
            </p>
            <button
              onClick={() => {
                fetchQuestions(state.currentDifficulty, 5).then(() => loadNextQuestion())
              }}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-atlan-primary text-white font-medium hover:bg-atlan-primary-light transition-colors"
            >
              <RotateCcw size={16} />
              Retry
            </button>
          </div>
        </div>
      </div>
    )
  }

  if (!currentQuestion) return null

  return (
    <div className={`min-h-screen flex flex-col ${isDark ? 'bg-atlan-dark' : 'bg-atlan-light'}`}>
      <Header isDark={isDark} onRetry={handleRetry} />

      <main className="flex-1 flex items-start justify-center px-4 pt-4 pb-12">
        <div className={`w-full max-w-2xl ${isTransitioning ? 'opacity-0' : 'animate-fade-in'} transition-opacity duration-200`}>
          {/* Progress & Info */}
          <div className="mb-6">
            <ProgressBar current={totalAnswered} total={TOTAL_QUESTIONS} />
            <div className="flex items-center justify-between mt-3">
              <div className="flex items-center gap-3">
                <span className={`text-sm font-medium ${isDark ? 'text-atlan-text-dark' : 'text-atlan-text-light'}`}>
                  Question {totalAnswered + 1} of {TOTAL_QUESTIONS}
                </span>
                <DifficultyBadge difficulty={state.currentDifficulty} />
              </div>
              <span className={`text-sm ${isDark ? 'text-atlan-text-dark-secondary' : 'text-atlan-text-light-secondary'}`}>
                Score: {totalScore}/{totalAnswered}
              </span>
            </div>
          </div>

          {/* Question */}
          <div className={`p-6 rounded-2xl border mb-4 ${isDark ? 'bg-atlan-dark-secondary border-atlan-dark-border' : 'bg-white border-atlan-light-border'}`}>
            <div className="flex items-start gap-3 mb-1">
              <Sparkles size={18} className="text-atlan-accent mt-0.5 shrink-0" />
              <span className={`text-xs font-medium ${isDark ? 'text-atlan-text-dark-secondary' : 'text-atlan-text-light-secondary'}`}>
                {currentQuestion.topic}
              </span>
            </div>
            <h2 className={`text-lg font-semibold leading-relaxed ${isDark ? 'text-white' : 'text-atlan-text-light'}`}>
              {currentQuestion.question}
            </h2>
          </div>

          {/* Options */}
          <div className="space-y-3 mb-6">
            {currentQuestion.options.map((option, index) => {
              const isCorrect = state.isAnswered && option === currentQuestion.correct_answer
              const isSelected = option === state.selectedAnswer
              const isWrong = state.isAnswered && isSelected && !isCorrect

              return (
                <button
                  key={index}
                  onClick={() => handleAnswer(option)}
                  disabled={state.isAnswered}
                  className={`
                    w-full text-left p-4 rounded-xl border transition-all duration-200
                    flex items-center gap-3 ${getOptionStyles(option)}
                    ${state.isAnswered ? 'cursor-default' : ''}
                  `}
                >
                  <span className={`
                    w-8 h-8 shrink-0 rounded-lg flex items-center justify-center text-sm font-semibold
                    ${isCorrect
                      ? 'bg-atlan-success text-white'
                      : isWrong
                        ? 'bg-atlan-error text-white'
                        : isDark
                          ? 'bg-atlan-dark-tertiary text-atlan-text-dark-secondary'
                          : 'bg-atlan-light-tertiary text-atlan-text-light-secondary'
                    }
                  `}>
                    {isCorrect ? <CheckCircle2 size={16} /> : isWrong ? <XCircle size={16} /> : String.fromCharCode(65 + index)}
                  </span>
                  <span className={`flex-1 text-sm ${isDark ? 'text-atlan-text-dark' : 'text-atlan-text-light'}`}>
                    {option}
                  </span>
                </button>
              )
            })}
          </div>

          {/* Explanation & Next */}
          {state.isAnswered && (
            <div className="animate-fade-in">
              <div className={`p-4 rounded-xl border mb-4 ${isDark ? 'bg-atlan-dark-secondary border-atlan-dark-border' : 'bg-white border-atlan-light-border'}`}>
                <p className={`text-sm leading-relaxed ${isDark ? 'text-atlan-text-dark-secondary' : 'text-atlan-text-light-secondary'}`}>
                  <span className="font-semibold text-atlan-primary">Explanation: </span>
                  {currentQuestion.explanation}
                </p>
              </div>
              <button
                onClick={handleNext}
                disabled={state.isLoading}
                className="w-full flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-base font-semibold text-white bg-gradient-to-r from-atlan-primary to-atlan-accent hover:from-atlan-primary-light hover:to-atlan-accent transition-all shadow-lg shadow-atlan-primary/25"
              >
                {state.isLoading ? (
                  <Loader2 size={18} className="animate-spin" />
                ) : (
                  <>
                    {totalAnswered >= TOTAL_QUESTIONS ? 'See Results' : 'Next Question'}
                    <ArrowRight size={18} />
                  </>
                )}
              </button>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}

function Header({ isDark, onRetry }) {
  return (
    <header className="flex justify-between items-center p-4 md:p-6">
      <div className="flex items-center gap-2">
        <Sparkles size={20} className="text-atlan-primary" />
        <span className={`text-sm font-semibold ${isDark ? 'text-atlan-text-dark-secondary' : 'text-atlan-text-light-secondary'}`}>
          Atlan CSM Academy
        </span>
      </div>
      <div className="flex items-center gap-3">
        <button
          onClick={onRetry}
          className={`text-sm font-medium px-3 py-1.5 rounded-lg transition-colors ${isDark ? 'text-atlan-text-dark-secondary hover:text-atlan-text-dark hover:bg-atlan-dark-tertiary' : 'text-atlan-text-light-secondary hover:text-atlan-text-light hover:bg-atlan-light-tertiary'}`}
        >
          Quit
        </button>
        <ThemeToggle />
      </div>
    </header>
  )
}
