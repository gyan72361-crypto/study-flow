const memory = new Map()
globalThis.localStorage = {
  getItem: (key) => (memory.has(key) ? memory.get(key) : null),
  setItem: (key, value) => memory.set(key, String(value)),
  removeItem: (key) => memory.delete(key),
}

const { buildStudySetFromNotes } = await import('../src/lib/fallbackParser.js')
const { normalizeStudyPayload, safeJsonParse, sanitizeStoredSet } = await import('../src/lib/schema.js')
const { generateStudySet } = await import('../src/lib/generateStudySet.js')
const { loadLibrary, saveLibrary } = await import('../src/lib/storage.js')
const { highlightTerms } = await import('../src/lib/format.js')
const { summaryToMarkdown } = await import('../src/lib/markdown.js')
const { getSample } = await import('../src/data/samples.js')

const failures = []
function check(name, condition) {
  if (!condition) failures.push(name)
  else console.log(`ok  ${name}`)
}

const broken = safeJsonParse('{not json')
check('malformed json is rejected', broken.ok === false && broken.value === null)
check('valid json parses', safeJsonParse('{"title":"A"}').ok === true)

let threw = false
try {
  normalizeStudyPayload({ title: 'Nope' }, { sourceNotes: 'short' })
} catch {
  threw = true
}
check('thin payload throws', threw)

const cognitive = getSample('cognitive-psychology')
const macro = getSample('macroeconomics')
for (const sample of [cognitive, macro]) {
  const set = normalizeStudyPayload(
    { ...sample.study, sourceNotes: sample.notes },
    { difficulty: 'hard', cardCount: 10, sourceNotes: sample.notes, origin: 'sample', sampleId: sample.id },
  )
  check(`${sample.id} has summary`, set.summary.bullets.length >= 4 && set.summary.vocabulary.length >= 4)
  check(`${sample.id} card count`, set.flashcards.length === 10)
  check(`${sample.id} quiz bounds`, set.quiz.every((item) => item.answerIndex >= 0 && item.answerIndex < item.choices.length && item.choices.length >= 2))
  check(`${sample.id} markdown`, summaryToMarkdown(set).includes('# ') && summaryToMarkdown(set).includes('Vocabulary'))
}

const parsed = buildStudySetFromNotes(cognitive.notes, { difficulty: 'medium', cardCount: 8 })
const local = normalizeStudyPayload(parsed, { difficulty: 'medium', cardCount: 8, sourceNotes: cognitive.notes, origin: 'local' })
check('parser cards', local.flashcards.length >= 4 && local.flashcards.length <= 8)
check('parser quiz', local.quiz.length >= 3 && local.quiz.every((item) => new Set(item.choices).size === item.choices.length))
check('parser keeps newlines', local.sourceNotes.includes('\n'))

let shortFailed = false
try {
  buildStudySetFromNotes('too short', { cardCount: 8 })
} catch {
  shortFailed = true
}
check('short notes throw', shortFailed)

const garbage = buildStudySetFromNotes(
  `Lecture on rivers\n\n**Delta**: A landform created where a river drops sediment as it meets standing water.\n**Tributary**: A stream that flows into a larger river rather than the sea.\n**Watershed**: The land area that drains into a particular river system.\n**Oxbow**: A curved lake left behind when a meander is cut off from the main channel.\n\n- Deltas grow when deposition outpaces the waves that would carry sediment away.\n- Tributaries add discharge and can change the sediment load of the main stem.\n- A watershed boundary is a ridge, not the river itself.\n- Oxbow lakes form after a neck is cut during a flood.\n`,
  { difficulty: 'hard', cardCount: 6 },
)
const river = normalizeStudyPayload(garbage, { difficulty: 'hard', cardCount: 6, sourceNotes: 'river', origin: 'local' })
check('custom notes become a full set', river.flashcards.length >= 4 && river.quiz.length >= 3 && river.summary.takeaways.length >= 2)

const highlighted = highlightTerms('The testing effect matters.', ['Testing effect', 'loop (verbal)'])
check('highlight survives regex chars', highlighted.some((part) => part.mark))

const generated = await generateStudySet({ sampleId: 'macroeconomics', difficulty: 'easy', cardCount: 6 })
check('sample generator', generated.studySet.origin === 'sample' && generated.studySet.flashcards.length === 6 && generated.studySet.quiz.length >= 3)

saveLibrary([generated.studySet, { title: 'broken' }, null])
const loaded = loadLibrary()
check('storage drops malformed sets', loaded.length === 1 && loaded[0].title === generated.studySet.title)
loaded[0].progress.cards[loaded[0].flashcards[0].id] = 'mastered'
saveLibrary(loaded)
const again = loadLibrary()
check('mastery survives reload', again[0].progress.cards[again[0].flashcards[0].id] === 'mastered')

const dirty = sanitizeStoredSet({ title: 'nope', flashcards: 'nope' })
check('sanitize rejects garbage objects', dirty === null)

if (failures.length) {
  console.error(`\n${failures.length} failed:\n- ${failures.join('\n- ')}`)
  process.exit(1)
}
console.log('\nAll checks passed.')
