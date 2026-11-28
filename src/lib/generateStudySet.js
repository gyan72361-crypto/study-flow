import { getSample } from '../data/samples.js'
import { buildStudySetFromNotes } from './fallbackParser.js'
import { normalizeStudyPayload } from './schema.js'

const SYSTEM_PROMPT = `You are Study Flow, an active-recall tutor. Convert lecture notes into one JSON object and nothing else.
Schema:
{
  "title": string,
  "subject": string,
  "summary": {
    "overview": string,
    "bullets": [{"text": string, "tag": "concept"|"process"|"evidence"}],
    "takeaways": [{"text": string, "tone": "flow"|"good"|"warn"|"bad", "label": string}],
    "vocabulary": [{"term": string, "definition": string}]
  },
  "flashcards": [{"front": string, "back": string, "hint": string}],
  "quiz": [{"question": string, "choices": string[], "answerIndex": number, "explanation": string, "level": "easy"|"medium"|"hard"}]
}
Rules:
- Use only ideas supported by the notes. Do not invent studies, numbers, or definitions.
- Produce at least 8 flashcards when the notes allow it, up to the requested count.
- Every quiz item has exactly 4 distinct choices. answerIndex is an integer from 0 to 3.
- Mix easy recall with harder application items. Explanations say why the answer is right.
- tone flow = core idea, good = remember, warn = watch for, bad = common mix-up.
- No markdown fences and no prose outside the JSON.`

export function hasOpenAiKey() {
  return Boolean(readApiKey())
}

export async function generateStudySet({ notes, difficulty = 'medium', cardCount = 8, sampleId = null }) {
  if (sampleId) {
    const sample = getSample(sampleId)
    if (!sample) throw new Error('That sample lecture is unavailable.')
    const studySet = normalizeStudyPayload(
      { ...sample.study, sourceNotes: sample.notes },
      {
        difficulty,
        cardCount,
        sourceNotes: sample.notes,
        origin: 'sample',
        sampleId,
      },
    )
    return { studySet, notice: 'Sample lecture ready. Summary, cards, and quiz are all live.' }
  }

  const sourceNotes = String(notes || '')
  const apiKey = readApiKey()
  if (apiKey) {
    try {
      const payload = await requestOpenAi(sourceNotes, { difficulty, cardCount }, apiKey)
      const studySet = normalizeStudyPayload(payload, {
        difficulty,
        cardCount,
        sourceNotes,
        origin: 'openai',
      })
      return { studySet, notice: 'Built with OpenAI from your notes.' }
    } catch (error) {
      const studySet = localSet(sourceNotes, { difficulty, cardCount })
      const reason = error?.name === 'AbortError' ? 'The OpenAI request timed out.' : 'OpenAI was unavailable.'
      return { studySet, notice: `${reason} Study Flow built this set with the local engine instead.` }
    }
  }

  const studySet = localSet(sourceNotes, { difficulty, cardCount })
  const notice =
    studySet.flashcards.length < cardCount
      ? `Local engine built ${studySet.flashcards.length} cards from these notes. Add detail for a larger deck.`
      : 'Built locally from your notes. Add an API key in .env if you want OpenAI generation.'
  return { studySet, notice }
}

function localSet(sourceNotes, options) {
  const payload = buildStudySetFromNotes(sourceNotes, options)
  return normalizeStudyPayload(payload, { ...options, sourceNotes, origin: 'local' })
}

async function requestOpenAi(notes, options, apiKey) {
  const model = readModel()
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), 45000)
  try {
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      signal: controller.signal,
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model,
        temperature: 0.3,
        response_format: { type: 'json_object' },
        messages: [
          { role: 'system', content: SYSTEM_PROMPT },
          {
            role: 'user',
            content: `Difficulty: ${options.difficulty}. Flashcard count: ${options.cardCount}.\n\nLecture notes:\n${notes.slice(0, 18000)}`,
          },
        ],
      }),
    })
    let body = null
    try {
      body = await response.json()
    } catch {
      throw new Error('OpenAI returned invalid JSON.')
    }
    if (!response.ok) {
      const message = body?.error?.message || `OpenAI request failed (${response.status}).`
      throw new Error(message)
    }
    const content = body?.choices?.[0]?.message?.content
    if (typeof content !== 'string') throw new Error('OpenAI returned an empty study set.')
    try {
      return JSON.parse(content)
    } catch {
      throw new Error('OpenAI returned malformed JSON.')
    }
  } finally {
    clearTimeout(timer)
  }
}

function readApiKey() {
  const raw = import.meta.env?.VITE_OPENAI_API_KEY
  if (typeof raw !== 'string') return ''
  const key = raw.trim()
  if (!key || key.length < 20 || /your[-_ ]?key|sk-\.\.\./i.test(key)) return ''
  return key
}

function readModel() {
  const model = import.meta.env?.VITE_OPENAI_MODEL
  if (typeof model === 'string' && model.trim()) return model.trim()
  return 'gpt-4o-mini'
}
