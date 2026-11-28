const STOP = new Set(
  'the a an of and or to in for that this with from by on as is are was were be being been it its their his her they them you your not into over after before about than then also more most other such only just can may using used use between across per via when while where which who what how why into onto within without during these those each both same than very into'.split(
    ' ',
  ),
)

const SUBJECT_HINTS = [
  [/memory|cognition|encoding|retrieval|attention/i, 'Cognitive psychology'],
  [/gdp|inflation|monetary|fiscal|unemployment|macro/i, 'Macroeconomics'],
  [/cell|protein|gene|enzyme|neuron/i, 'Biology'],
  [/force|velocity|energy|quantum|circuit/i, 'Physics'],
  [/constitution|democracy|treaty|election/i, 'Political science'],
]

export function buildStudySetFromNotes(notes, options = {}) {
  const text = cleanNotes(notes)
  if (text.length < 80) {
    throw new Error('Paste a fuller lecture — at least a short paragraph — so Study Flow can extract concepts.')
  }

  const sections = parseSections(text)
  const vocabulary = uniqueTerms(extractVocabulary(text, sections))
  const bullets = extractBullets(text, sections)
  if (bullets.length < 2 && vocabulary.length < 2) {
    throw new Error('These notes do not have enough distinct ideas yet. Add headings, definitions, or a few more sentences.')
  }

  const title = inferTitle(text, sections)
  const subject = inferSubject(text)
  const takeaways = buildTakeaways(sections, bullets)
  const flashcards = buildFlashcards({ vocabulary, sections, bullets, cardCount: options.cardCount || 8 })
  const quiz = buildQuiz(flashcards, bullets, options.difficulty || 'medium')

  return {
    title,
    subject,
    summary: {
      overview: buildOverview(sections, bullets),
      bullets: bullets.slice(0, 12).map((text) => ({ text, tag: tagFor(text) })),
      takeaways,
      vocabulary: vocabulary.slice(0, 12),
    },
    flashcards,
    quiz,
  }
}

function cleanNotes(notes) {
  return String(notes || '')
    .replace(/\r\n/g, '\n')
    .replace(/<[^>]+>/g, ' ')
    .replace(/[\u0000-\u0008]/g, '')
    .trim()
    .slice(0, 24000)
}

function parseSections(text) {
  const sections = []
  let current = { heading: '', lines: [] }
  for (const line of text.split('\n')) {
    const heading = line.match(/^#{1,3}\s+(.+)/)
    if (heading) {
      if (current.heading || current.lines.some((item) => item.trim())) sections.push(current)
      current = { heading: heading[1].replace(/[*_`]/g, '').trim(), lines: [] }
    } else {
      current.lines.push(line)
    }
  }
  if (current.heading || current.lines.some((item) => item.trim())) sections.push(current)
  return sections.map((section) => ({
    heading: section.heading,
    body: section.lines.join('\n').trim(),
  }))
}

function extractVocabulary(text, sections) {
  const found = []
  const lines = text.split('\n')
  for (const rawLine of lines) {
    const line = rawLine.trim().replace(/^[-*]\s+/, '')
    if (!line || line.startsWith('#')) continue
    const bold = line.match(/^\*\*(.+?)\*\*\s*[:—–-]\s*(.+)$/)
    if (bold) {
      pushTerm(found, bold[1], bold[2])
      continue
    }
    const labeled = line.match(/^([A-Za-z][^:]{2,64}?)\s*[:—–]\s+(.{12,})$/)
    if (labeled && !/[.!?]$/.test(labeled[1])) {
      pushTerm(found, labeled[1], labeled[2])
    }
  }

  for (const match of text.matchAll(/\*\*(.+?)\*\*/g)) {
    const term = tidy(match[1])
    if (term.length < 3 || term.length > 60 || found.some((item) => item.term.toLowerCase() === term.toLowerCase())) continue
    const after = text.slice(match.index + match[0].length).replace(/^[\s:—–-]+/, '')
    const definition = after.split(/[.\n]/)[0]?.trim()
    if (definition && definition.length > 12 && definition.length < 180) {
      found.push({ term, definition: tidy(definition) })
    }
  }

  for (const section of sections) {
    if (!section.heading || section.heading.length > 60) continue
    const sentence = sentences(section.body)[0]
    if (!sentence) continue
    if (!found.some((item) => item.term.toLowerCase() === section.heading.toLowerCase())) {
      found.push({ term: section.heading, definition: sentence })
    }
  }
  return found
}

function pushTerm(list, term, definition) {
  const cleanTerm = tidy(term).replace(/^\*\*|\*\*$/g, '')
  const cleanDefinition = tidy(definition).replace(/\*\*/g, '')
  if (cleanTerm.length < 3 || cleanTerm.length > 70 || cleanDefinition.length < 12) return
  list.push({ term: cleanTerm, definition: cleanDefinition })
}

function extractBullets(text, sections) {
  const bullets = []
  for (const line of text.split('\n')) {
    const match = line.trim().match(/^[-*]\s+(.+)/)
    if (!match) continue
    const value = tidy(match[1].replace(/\*\*/g, ''))
    if (value.length > 24) bullets.push(value)
  }
  if (bullets.length >= 4) return uniqueStrings(bullets).slice(0, 12)
  for (const section of sections) {
    for (const sentence of sentences(section.body).slice(0, 2)) bullets.push(sentence)
  }
  return uniqueStrings(bullets).slice(0, 12)
}

function buildTakeaways(sections, bullets) {
  const seeds = []
  for (const section of sections) {
    const sentence = sentences(section.body)[0]
    if (sentence) seeds.push(sentence)
  }
  const source = (seeds.length ? seeds : bullets).slice(0, 4)
  const tones = ['flow', 'good', 'warn', 'bad']
  const labels = ['Core idea', 'Remember', 'Watch for', 'Common mix-up']
  return source.map((text, index) => ({
    text,
    tone: tones[index] || 'flow',
    label: labels[index] || 'Key idea',
  }))
}

function buildOverview(sections, bullets) {
  const first = sections.map((section) => sentences(section.body)[0]).filter(Boolean)
  const lead = first.slice(0, 2).join(' ')
  if (lead.length > 40) return lead
  return bullets.slice(0, 2).join(' ')
}

function buildFlashcards({ vocabulary, sections, bullets, cardCount }) {
  const target = Math.max(4, Math.min(16, Number(cardCount) || 8))
  const cards = []
  for (const item of vocabulary) {
    cards.push({
      front: `What is ${item.term}?`,
      back: item.definition,
      hint: 'Definition from your notes',
      term: item.term,
    })
  }
  for (const section of sections) {
    if (!section.heading) continue
    const detail = sentences(section.body).slice(0, 2).join(' ')
    if (detail.length < 20) continue
    cards.push({
      front: `Explain ${section.heading} in the context of this lecture.`,
      back: detail,
      hint: section.heading,
      term: section.heading,
    })
  }
  for (const bullet of bullets) {
    const cloze = makeCloze(bullet)
    if (!cloze) continue
    cards.push({
      front: cloze.prompt,
      back: `${cloze.answer}. Full idea: ${bullet}`,
      hint: 'Fill the blank from the lecture',
      term: cloze.answer,
    })
  }
  return uniqueBy(cards, (card) => card.front.toLowerCase()).slice(0, target)
}

function buildQuiz(cards, bullets, difficulty) {
  const bank = []
  const usable = cards.filter((card) => card.term && card.back)
  for (const card of usable) {
    const distractors = otherValues(usable, card, (item) => shortDefinition(item))
    if (distractors.length < 2) continue
    const choices = shuffle([shortDefinition(card), ...distractors.slice(0, 3)])
    bank.push({
      question: `Which description best matches “${card.term}”?`,
      choices,
      answerIndex: choices.indexOf(shortDefinition(card)),
      explanation: `${card.term}: ${card.back}`,
      level: 'easy',
    })
    const termChoices = shuffle([card.term, ...otherValues(usable, card, (item) => item.term).slice(0, 3)])
    bank.push({
      question: `Which term fits this description? “${clip(card.back, 140)}”`,
      choices: termChoices,
      answerIndex: termChoices.indexOf(card.term),
      explanation: `The notes define ${card.term} as ${card.back}`,
      level: 'medium',
    })
  }

  const facts = uniqueStrings(bullets).slice(0, 6)
  if (facts.length >= 4) {
    const falseFact = falsify(facts[0])
    const choices = shuffle([falseFact, ...facts.slice(1, 4)])
    bank.push({
      question: 'Which statement is NOT supported by the lecture notes?',
      choices,
      answerIndex: choices.indexOf(falseFact),
      explanation: `The other statements come from the notes. This one changes the original idea: “${facts[0]}”`,
      level: 'hard',
    })
  }

  const preference =
    difficulty === 'hard' ? ['hard', 'medium', 'easy'] : difficulty === 'easy' ? ['easy', 'medium', 'hard'] : ['medium', 'easy', 'hard']
  const rank = (level) => {
    const index = preference.indexOf(level)
    return index === -1 ? preference.length : index
  }
  const ranked = bank
    .filter((item) => item.choices.every(Boolean) && new Set(item.choices).size === item.choices.length)
    .sort((a, b) => rank(a.level) - rank(b.level))
  const count = difficulty === 'easy' ? 5 : difficulty === 'hard' ? 8 : 6
  const picked = []
  const seen = new Set()
  for (const item of ranked) {
    if (seen.has(item.question)) continue
    seen.add(item.question)
    picked.push(item)
    if (picked.length >= count) break
  }
  return picked
}

function inferTitle(text, sections) {
  const heading = sections.find((section) => section.heading)?.heading
  if (heading && heading.length < 72) return heading
  const first = text.split('\n').map((line) => line.trim()).find(Boolean) || 'Lecture notes'
  return clip(first.replace(/^#+\s*/, ''), 72)
}

function inferSubject(text) {
  for (const [pattern, label] of SUBJECT_HINTS) {
    if (pattern.test(text)) return label
  }
  return 'Lecture notes'
}

function sentences(paragraph) {
  return String(paragraph || '')
    .replace(/\s+/g, ' ')
    .split(/(?<=[.!?])\s+(?=[A-Z0-9“"])/)
    .map((item) => tidy(item))
    .filter((item) => item.length > 36 && item.length < 320)
}

function makeCloze(sentence) {
  const words = sentence.split(/\s+/)
  let best = -1
  let score = 0
  words.forEach((word, index) => {
    const token = word.replace(/[^A-Za-z0-9-]/g, '')
    if (token.length < 6 || STOP.has(token.toLowerCase())) return
    const next = token.length + (/[A-Z]/.test(token[0]) ? 4 : 0) + (/\d/.test(token) ? 2 : 0)
    if (next > score) {
      score = next
      best = index
    }
  })
  if (best < 0) return null
  const answer = words[best].replace(/^[("']+|[)."',:;]+$/g, '')
  if (answer.length < 4) return null
  const promptWords = [...words]
  promptWords[best] = '______'
  return { prompt: `Fill in the blank: ${promptWords.join(' ')}`, answer }
}

function falsify(sentence) {
  const swaps = [
    [/increase/i, 'decrease'],
    [/decrease/i, 'increase'],
    [/higher/i, 'lower'],
    [/lower/i, 'higher'],
    [/more/i, 'less'],
    [/less/i, 'more'],
    [/before/i, 'after'],
    [/after/i, 'before'],
    [/short-term/i, 'long-term'],
    [/long-term/i, 'short-term'],
    [/not /i, ''],
  ]
  for (const [pattern, replacement] of swaps) {
    if (pattern.test(sentence)) return sentence.replace(pattern, replacement)
  }
  return `It is unrelated to the lecture that ${sentence.charAt(0).toLowerCase()}${sentence.slice(1)}`
}

function shortDefinition(card) {
  return clip(card.back.replace(/\s*Full idea:.*$/, ''), 140)
}

function otherValues(list, current, pick) {
  const own = pick(current)
  const values = []
  for (const item of shuffle(list)) {
    if (item === current) continue
    const value = pick(item)
    if (!value || value === own || values.includes(value)) continue
    values.push(value)
  }
  return values
}

function tagFor(text) {
  if (/\d|%|study|evidence|found|showed/i.test(text)) return 'evidence'
  if (/then|when|by |through|process|steps/i.test(text)) return 'process'
  return 'concept'
}

function tidy(value) {
  return String(value || '').replace(/\s+/g, ' ').trim()
}

function clip(value, max) {
  const text = tidy(value)
  if (text.length <= max) return text
  return `${text.slice(0, max - 1).replace(/\s+\S*$/, '')}…`
}

function uniqueStrings(list) {
  const seen = new Set()
  const next = []
  for (const item of list) {
    const key = item.toLowerCase()
    if (seen.has(key)) continue
    seen.add(key)
    next.push(item)
  }
  return next
}

function uniqueTerms(list) {
  const seen = new Set()
  const next = []
  for (const item of list) {
    const key = item.term.toLowerCase()
    if (seen.has(key)) continue
    seen.add(key)
    next.push(item)
  }
  return next
}

function uniqueBy(list, keyFn) {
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

function shuffle(list) {
  const next = [...list]
  for (let index = next.length - 1; index > 0; index -= 1) {
    const swap = Math.floor(Math.random() * (index + 1))
    ;[next[index], next[swap]] = [next[swap], next[index]]
  }
  return next
}
