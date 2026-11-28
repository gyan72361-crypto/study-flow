const TONES = new Set(['flow', 'good', 'warn', 'bad'])
const LEVELS = new Set(['easy', 'medium', 'hard'])
const TAGS = new Set(['concept', 'process', 'evidence'])

export function asText(value, fallback = '') {
  if (typeof value === 'string') return value.replace(/\s+/g, ' ').trim()
  if (typeof value === 'number' && Number.isFinite(value)) return String(value)
  return fallback
}

export function asMultiline(value) {
  if (typeof value !== 'string') return ''
  return value.replace(/\r\n/g, '\n').trim()
}

export function safeJsonParse(input) {
  if (typeof input !== 'string' || !input.trim()) return { ok: false, value: null }
  try {
    return { ok: true, value: JSON.parse(input) }
  } catch (error) {
    return { ok: false, value: null, error }
  }
}

export function uid(prefix = 'id') {
  const cryptoRef = globalThis.crypto
  if (cryptoRef?.randomUUID) return `${prefix}_${cryptoRef.randomUUID()}`
  return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`
}

function asArray(value) {
  return Array.isArray(value) ? value : []
}

export function pickQuiz(questions, difficulty = 'medium') {
  const clean = asArray(questions).filter(isQuestion)
  const preference =
    difficulty === 'easy'
      ? ['easy', 'medium', 'hard']
      : difficulty === 'hard'
        ? ['hard', 'medium', 'easy']
        : ['medium', 'easy', 'hard']
  const ranked = [...clean].sort(
    (a, b) => preference.indexOf(a.level) - preference.indexOf(b.level),
  )
  const count = difficulty === 'easy' ? 5 : difficulty === 'hard' ? 8 : 6
  const picked = ranked.slice(0, Math.min(count, ranked.length))
  return picked.length >= 3 ? picked : clean.slice(0, Math.min(8, clean.length))
}

function isQuestion(item) {
  if (!item || typeof item !== 'object') return false
  const choices = asArray(item.choices).map((choice) => asText(choice)).filter(Boolean)
  const answerIndex = Number(item.answerIndex)
  return (
    asText(item.question).length > 8 &&
    choices.length >= 2 &&
    Number.isInteger(answerIndex) &&
    answerIndex >= 0 &&
    answerIndex < choices.length
  )
}

export function normalizeStudyPayload(raw, options = {}) {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    throw new Error('The study engine returned something that was not a study set.')
  }

  const cardCount = clampCount(options.cardCount)
  const difficulty = LEVELS.has(options.difficulty) ? options.difficulty : 'medium'
  const summary = raw.summary && typeof raw.summary === 'object' ? raw.summary : {}

  const bullets = asArray(summary.bullets)
    .map((item) => {
      if (typeof item === 'string') return { text: asText(item), tag: 'concept' }
      const text = asText(item?.text)
      if (!text) return null
      return { text, tag: TAGS.has(item?.tag) ? item.tag : 'concept' }
    })
    .filter(Boolean)
    .slice(0, 14)

  const takeaways = asArray(summary.takeaways)
    .map((item) => {
      const text = asText(item?.text ?? item)
      if (!text) return null
      return {
        text,
        tone: TONES.has(item?.tone) ? item.tone : 'flow',
        label: asText(item?.label, 'Key idea'),
      }
    })
    .filter(Boolean)
    .slice(0, 6)

  const vocabulary = asArray(summary.vocabulary)
    .map((item) => {
      const term = asText(item?.term)
      const definition = asText(item?.definition)
      if (!term || !definition) return null
      return { term, definition }
    })
    .filter(Boolean)
    .slice(0, 16)

  const flashcards = asArray(raw.flashcards)
    .map((card) => {
      const front = asText(card?.front)
      const back = asText(card?.back)
      if (front.length < 4 || back.length < 4) return null
      return {
        id: asText(card?.id) || uid('card'),
        front,
        back,
        hint: asText(card?.hint),
      }
    })
    .filter(Boolean)

  const uniqueCards = dedupeBy(flashcards, (card) => card.front.toLowerCase()).slice(0, cardCount)

  const quiz = pickQuiz(raw.quiz, difficulty).map((item) => ({
    id: asText(item.id) || uid('quiz'),
    question: asText(item.question),
    choices: asArray(item.choices).map((choice) => asText(choice)).filter(Boolean).slice(0, 4),
    answerIndex: Number(item.answerIndex),
    explanation: asText(item.explanation, 'This answer is the one supported by the lecture notes.'),
    level: LEVELS.has(item.level) ? item.level : difficulty,
  }))

  if (uniqueCards.length < 3 || quiz.length < 3 || bullets.length < 2) {
    throw new Error('These notes are too thin to build a summary, deck, and quiz. Add a bit more detail.')
  }

  const now = new Date().toISOString()
  return {
    id: uid('set'),
    createdAt: now,
    updatedAt: now,
    title: asText(raw.title, 'Untitled study set'),
    subject: asText(raw.subject, 'Lecture notes'),
    sourceNotes: asMultiline(options.sourceNotes ?? raw.sourceNotes),
    origin: options.origin || 'local',
    sampleId: options.sampleId || null,
    notice: null,
    options: { difficulty, cardCount },
    summary: {
      overview: asText(summary.overview, bullets[0]?.text || ''),
      bullets,
      takeaways: takeaways.length
        ? takeaways
        : bullets.slice(0, 3).map((bullet, index) => ({
            text: bullet.text,
            tone: ['flow', 'good', 'warn'][index] || 'flow',
            label: 'Key idea',
          })),
      vocabulary,
    },
    flashcards: uniqueCards,
    quiz,
    progress: {
      cards: {},
      quizHistory: [],
    },
  }
}

export function sanitizeStoredSet(value) {
  if (!value || typeof value !== 'object') return null
  try {
    const restored = normalizeStudyPayload(value, {
      cardCount: value.options?.cardCount || value.flashcards?.length || 8,
      difficulty: value.options?.difficulty || 'medium',
      sourceNotes: typeof value.sourceNotes === 'string' ? value.sourceNotes : '',
      origin: value.origin,
      sampleId: value.sampleId,
    })
    restored.id = asText(value.id) || restored.id
    restored.createdAt = asText(value.createdAt, restored.createdAt)
    restored.updatedAt = asText(value.updatedAt, restored.updatedAt)
    restored.progress = sanitizeProgress(value.progress, restored)
    return restored
  } catch {
    return null
  }
}

function sanitizeProgress(progress, studySet) {
  const cards = {}
  const rawCards = progress?.cards && typeof progress.cards === 'object' ? progress.cards : {}
  for (const card of studySet.flashcards) {
    const status = rawCards[card.id]
    if (status === 'mastered' || status === 'review') cards[card.id] = status
  }
  const quizHistory = asArray(progress?.quizHistory)
    .map((item) => {
      const correct = Number(item?.correct)
      const total = Number(item?.total)
      if (!Number.isFinite(correct) || !Number.isFinite(total) || total <= 0) return null
      return {
        at: asText(item.at, new Date().toISOString()),
        correct: Math.max(0, Math.min(total, correct)),
        total,
        missedIds: asArray(item.missedIds).map((id) => asText(id)).filter(Boolean),
      }
    })
    .filter(Boolean)
    .slice(-20)
  return { cards, quizHistory }
}

function clampCount(value) {
  const number = Number(value)
  if (!Number.isFinite(number)) return 8
  return Math.max(4, Math.min(16, Math.round(number)))
}

function dedupeBy(list, keyFn) {
  const seen = new Set()
  const next = []
  for (const item of list) {
    const key = keyFn(item)
    if (seen.has(key)) continue
    seen.add(key)
    next.push(item)
  }
  return next
}
