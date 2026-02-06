import express from 'express'
import cors from 'cors'
import { readFileSync, writeFileSync, existsSync } from 'fs'
import { join, dirname } from 'path'
import { fileURLToPath } from 'url'
import { questions } from './questions.js'

const __dirname = dirname(fileURLToPath(import.meta.url))
const LEADERBOARD_FILE = join(__dirname, 'leaderboard.json')

const app = express()
app.use(cors())
app.use(express.json())

// Health check for Render
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' })
})

// --- Leaderboard helpers ---

function readLeaderboard() {
  if (!existsSync(LEADERBOARD_FILE)) return []
  try {
    return JSON.parse(readFileSync(LEADERBOARD_FILE, 'utf-8'))
  } catch {
    return []
  }
}

function writeLeaderboard(data) {
  writeFileSync(LEADERBOARD_FILE, JSON.stringify(data, null, 2))
}

// --- Question selection (random, no repeats) ---

function shuffle(array) {
  const arr = [...array]
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]]
  }
  return arr
}

app.post('/api/generate-questions', (req, res) => {
  const { difficulty = 'beginner', count = 5, existingQuestions = [] } = req.body

  const pool = questions[difficulty] || questions.beginner

  // Filter out already-asked questions
  const available = pool.filter(q => !existingQuestions.includes(q.question))

  // If we've exhausted the pool, allow repeats from the full pool
  const source = available.length >= count ? available : pool

  // Shuffle and pick the requested count, then randomize option order per question
  const selected = shuffle(source).slice(0, count).map(q => ({
    ...q,
    options: shuffle(q.options),
  }))

  res.json(selected)
})

// --- Leaderboard routes ---

app.get('/api/leaderboard', (req, res) => {
  const entries = readLeaderboard()
  res.json(entries)
})

app.post('/api/leaderboard', (req, res) => {
  const { name, score, total, breakdown, date } = req.body

  if (!name || score === undefined || !total) {
    return res.status(400).json({ error: 'Missing required fields' })
  }

  const entries = readLeaderboard()
  entries.push({ name, score, total, breakdown, date: date || new Date().toISOString() })

  // Keep only top 100
  entries.sort((a, b) => b.score - a.score)
  const trimmed = entries.slice(0, 100)

  writeLeaderboard(trimmed)
  res.json({ success: true })
})

const PORT = process.env.PORT || 3001

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`)
  console.log(`Question bank: ${questions.beginner.length} beginner, ${questions.intermediate.length} intermediate, ${questions.advanced.length} advanced`)
})
