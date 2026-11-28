export function formatWhen(iso) {
  const time = new Date(iso).getTime()
  if (!Number.isFinite(time)) return ''
  const minutes = Math.round((Date.now() - time) / 60000)
  if (minutes < 1) return 'Just now'
  if (minutes < 60) return `${minutes}m ago`
  const hours = Math.round(minutes / 60)
  if (hours < 24) return `${hours}h ago`
  const days = Math.round(hours / 24)
  if (days < 14) return `${days}d ago`
  return new Date(time).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })
}

export function escapeRegExp(value) {
  return String(value).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

export function highlightTerms(text, terms) {
  const source = String(text || '')
  const safeTerms = [...new Set((terms || []).map((term) => String(term).trim()).filter((term) => term.length > 2))]
    .sort((a, b) => b.length - a.length)
  if (!safeTerms.length) return [{ text: source, mark: false }]
  let pattern
  try {
    pattern = new RegExp(`(${safeTerms.map(escapeRegExp).join('|')})`, 'gi')
  } catch {
    return [{ text: source, mark: false }]
  }
  return source
    .split(pattern)
    .filter((part) => part !== '')
    .map((part) => ({
      text: part,
      mark: safeTerms.some((term) => term.toLowerCase() === part.toLowerCase()),
    }))
}

export async function copyText(text) {
  const value = String(text ?? '')
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(value)
      return true
    }
  } catch {
    /* Fall through to the selection fallback. */
  }
  try {
    const area = document.createElement('textarea')
    area.value = value
    area.setAttribute('readonly', '')
    area.style.position = 'fixed'
    area.style.left = '-9999px'
    document.body.appendChild(area)
    area.select()
    const ok = document.execCommand('copy')
    document.body.removeChild(area)
    return ok
  } catch {
    return false
  }
}

export function masteryStats(studySet) {
  const cards = studySet?.flashcards || []
  const progress = studySet?.progress?.cards || {}
  let mastered = 0
  let review = 0
  for (const card of cards) {
    if (progress[card.id] === 'mastered') mastered += 1
    else if (progress[card.id] === 'review') review += 1
  }
  return { total: cards.length, mastered, review, fresh: Math.max(0, cards.length - mastered - review) }
}

export function lastQuiz(studySet) {
  const history = studySet?.progress?.quizHistory
  if (!Array.isArray(history) || !history.length) return null
  return history[history.length - 1]
}
