import { useReducer, useCallback, useRef } from 'react'
import { generateQuestions } from '../services/api'

const TOTAL_QUESTIONS = 30
const BEGINNER_THRESHOLD = 5    // questions at beginner
const BEGINNER_PASS = 4         // need 4/5 to advance
const INTERMEDIATE_THRESHOLD = 10 // questions at intermediate
const INTERMEDIATE_PASS = 8      // need 8/10 to advance

const initialState = {
  playerName: '',
  currentDifficulty: 'beginner',
  questionIndex: 0,
  questions: [],
  questionQueue: [],
  answers: [],
  difficultyStats: {
    beginner: { asked: 0, correct: 0 },
    intermediate: { asked: 0, correct: 0 },
    advanced: { asked: 0, correct: 0 },
  },
  selectedAnswer: null,
  isAnswered: false,
  isLoading: false,
  isComplete: false,
  error: null,
  promotedToIntermediate: false,
  promotedToAdvanced: false,
}

function quizReducer(state, action) {
  switch (action.type) {
    case 'SET_PLAYER_NAME':
      return { ...state, playerName: action.payload }

    case 'SET_LOADING':
      return { ...state, isLoading: action.payload, error: null }

    case 'SET_ERROR':
      return { ...state, error: action.payload, isLoading: false }

    case 'ADD_QUESTIONS_TO_QUEUE':
      return {
        ...state,
        questionQueue: [...state.questionQueue, ...action.payload],
        isLoading: false,
      }

    case 'LOAD_NEXT_QUESTION': {
      if (state.questionQueue.length === 0) {
        return { ...state, isLoading: true }
      }
      const [nextQuestion, ...remainingQueue] = state.questionQueue
      return {
        ...state,
        questions: [...state.questions, nextQuestion],
        questionQueue: remainingQueue,
        selectedAnswer: null,
        isAnswered: false,
      }
    }

    case 'SELECT_ANSWER':
      if (state.isAnswered) return state
      return { ...state, selectedAnswer: action.payload, isAnswered: true }

    case 'RECORD_ANSWER': {
      const { isCorrect, questionDifficulty } = action.payload
      const newStats = { ...state.difficultyStats }
      newStats[questionDifficulty] = {
        asked: newStats[questionDifficulty].asked + 1,
        correct: newStats[questionDifficulty].correct + (isCorrect ? 1 : 0),
      }

      const currentQuestion = state.questions[state.questions.length - 1]
      const newAnswer = {
        question: currentQuestion.question,
        options: currentQuestion.options,
        selectedAnswer: state.selectedAnswer,
        correctAnswer: currentQuestion.correct_answer,
        explanation: currentQuestion.explanation,
        topic: currentQuestion.topic,
        difficulty: questionDifficulty,
        isCorrect,
      }

      const totalAsked = newStats.beginner.asked + newStats.intermediate.asked + newStats.advanced.asked

      // Determine new difficulty
      let newDifficulty = state.currentDifficulty
      let promotedToIntermediate = state.promotedToIntermediate
      let promotedToAdvanced = state.promotedToAdvanced

      if (state.currentDifficulty === 'beginner' && newStats.beginner.asked >= BEGINNER_THRESHOLD) {
        if (newStats.beginner.correct >= BEGINNER_PASS) {
          newDifficulty = 'intermediate'
          promotedToIntermediate = true
        }
        // If they didn't pass, stay at beginner
      }

      if (state.currentDifficulty === 'intermediate' && newStats.intermediate.asked >= INTERMEDIATE_THRESHOLD) {
        if (newStats.intermediate.correct >= INTERMEDIATE_PASS) {
          newDifficulty = 'advanced'
          promotedToAdvanced = true
        }
        // If they didn't pass, stay at intermediate
      }

      const isComplete = totalAsked >= TOTAL_QUESTIONS

      return {
        ...state,
        answers: [...state.answers, newAnswer],
        difficultyStats: newStats,
        questionIndex: state.questionIndex + 1,
        currentDifficulty: newDifficulty,
        promotedToIntermediate,
        promotedToAdvanced,
        isComplete,
      }
    }

    case 'RESET':
      return { ...initialState }

    default:
      return state
  }
}

export function useQuiz() {
  const [state, dispatch] = useReducer(quizReducer, initialState)
  const generatedQuestionsRef = useRef([])

  const fetchQuestions = useCallback(async (difficulty, count = 5) => {
    dispatch({ type: 'SET_LOADING', payload: true })
    try {
      const existingTexts = generatedQuestionsRef.current.map(q => q.question)
      const questions = await generateQuestions(difficulty, count, existingTexts)
      generatedQuestionsRef.current = [...generatedQuestionsRef.current, ...questions]
      dispatch({ type: 'ADD_QUESTIONS_TO_QUEUE', payload: questions })
      return questions
    } catch (err) {
      dispatch({ type: 'SET_ERROR', payload: err.message })
      throw err
    }
  }, [])

  const loadNextQuestion = useCallback(() => {
    dispatch({ type: 'LOAD_NEXT_QUESTION' })
  }, [])

  const selectAnswer = useCallback((answer) => {
    dispatch({ type: 'SELECT_ANSWER', payload: answer })
  }, [])

  const recordAnswer = useCallback((isCorrect, questionDifficulty) => {
    dispatch({ type: 'RECORD_ANSWER', payload: { isCorrect, questionDifficulty } })
  }, [])

  const setPlayerName = useCallback((name) => {
    dispatch({ type: 'SET_PLAYER_NAME', payload: name })
  }, [])

  const resetQuiz = useCallback(() => {
    generatedQuestionsRef.current = []
    dispatch({ type: 'RESET' })
  }, [])

  const totalScore = state.answers.filter(a => a.isCorrect).length
  const totalAnswered = state.answers.length

  return {
    state,
    totalScore,
    totalAnswered,
    fetchQuestions,
    loadNextQuestion,
    selectAnswer,
    recordAnswer,
    setPlayerName,
    resetQuiz,
  }
}
