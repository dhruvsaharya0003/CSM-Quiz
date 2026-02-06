// In dev, Vite proxies /api to localhost:3001. In production, use the deployed backend URL.
const API_BASE = import.meta.env.VITE_API_URL || '/api'

export async function generateQuestions(difficulty, count = 5, existingQuestions = []) {
  const response = await fetch(`${API_BASE}/generate-questions`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ difficulty, count, existingQuestions }),
  })

  if (!response.ok) {
    const error = await response.json().catch(() => ({ error: 'Failed to generate questions' }))
    throw new Error(error.error || 'Failed to generate questions')
  }

  return response.json()
}

export async function getLeaderboard() {
  const response = await fetch(`${API_BASE}/leaderboard`)
  if (!response.ok) throw new Error('Failed to fetch leaderboard')
  return response.json()
}

export async function submitScore(entry) {
  const response = await fetch(`${API_BASE}/leaderboard`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(entry),
  })
  if (!response.ok) throw new Error('Failed to submit score')
  return response.json()
}
