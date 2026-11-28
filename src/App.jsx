import { useCallback, useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import Landing from './components/Landing.jsx'
import Logo from './components/Logo.jsx'
import NoteInput from './components/NoteInput.jsx'
import SummaryView from './components/SummaryView.jsx'
import FlashcardDeck from './components/FlashcardDeck.jsx'
import QuizEngine from './components/QuizEngine.jsx'
import StudyHistory from './components/StudyHistory.jsx'
import { getSample } from './data/samples.js'
import { hasOpenAiKey, generateStudySet } from './lib/generateStudySet.js'
import { loadActiveId, loadLibrary, saveActiveId, saveLibrary } from './lib/storage.js'

const TABS = [
  { id: 'notes', label: 'Studio' },
  { id: 'summary', label: 'Summary' },
  { id: 'cards', label: 'Cards' },
  { id: 'quiz', label: 'Quiz' },
]

const EMPTY_CARDS = []

export default function App() {
  const [library, setLibrary] = useState(() => loadLibrary())
  const [activeId, setActiveId] = useState(() => loadActiveId())
  const [view, setView] = useState(() => (loadLibrary().length && loadActiveId() ? 'workspace' : 'landing'))
  const [tab, setTab] = useState('summary')
  const [drawer, setDrawer] = useState(false)
  const [notes, setNotes] = useState('')
  const [difficulty, setDifficulty] = useState('medium')
  const [cardCount, setCardCount] = useState(8)
  const [boundSample, setBoundSample] = useState(null)
  const [generating, setGenerating] = useState(false)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const [storageError, setStorageError] = useState('')

  const active = library.find((item) => item.id === activeId) || null

  useEffect(() => {
    try {
      saveLibrary(library)
      setStorageError('')
    } catch {
      setStorageError('This browser blocked local saving. Your set still works until you refresh.')
    }
  }, [library])

  useEffect(() => {
    saveActiveId(active && active.id)
  }, [active])

  useEffect(() => {
    if (!active && library.length) setActiveId(library[0].id)
  }, [active, library])

  useEffect(() => {
    if (!active) return
    setNotes(active.sourceNotes || '')
    setDifficulty(active.options?.difficulty || 'medium')
    setCardCount(active.options?.cardCount || Math.min(12, Math.max(6, active.flashcards?.length || 8)))
  }, [active?.id])

  const recordQuiz = useCallback((result) => {
    setLibrary((current) =>
      current.map((item) => {
        if (item.id !== activeId) return item
        const history = item.progress?.quizHistory || []
        const last = history[history.length - 1]
        const sameMisses = Array.isArray(last?.missedIds) && last.missedIds.join('|') === result.missedIds.join('|')
        if (last && last.correct === result.correct && last.total === result.total && sameMisses) {
          const age = Date.now() - new Date(last.at).getTime()
          if (age >= 0 && age < 2500) return item
        }
        const entry = {
          at: new Date().toISOString(),
          correct: result.correct,
          total: result.total,
          missedIds: result.missedIds,
        }
        return {
          ...item,
          updatedAt: entry.at,
          progress: { ...item.progress, quizHistory: [...history, entry].slice(-20) },
        }
      }),
    )
  }, [activeId])

  function openStudio() {
    setView('workspace')
    setTab('notes')
    setDrawer(false)
  }

  function selectSet(id) {
    const item = library.find((entry) => entry.id === id)
    if (!item) return
    setActiveId(id)
    setNotes(item.sourceNotes || '')
    setDifficulty(item.options?.difficulty || 'medium')
    setCardCount(item.options?.cardCount || 8)
    setBoundSample(null)
    setError('')
    setView('workspace')
    setTab('summary')
    setDrawer(false)
  }

  function deleteSet(id) {
    const next = library.filter((item) => item.id !== id)
    setLibrary(next)
    if (id === activeId) {
      const fallback = next[0]
      setActiveId(fallback?.id || null)
      setNotes(fallback?.sourceNotes || '')
      if (!fallback) setTab('notes')
    }
  }

  function loadSample(sampleId) {
    const sample = getSample(sampleId)
    if (!sample) return
    setNotes(sample.notes)
    setBoundSample(sample)
    setError('')
    setTab('notes')
    setView('workspace')
  }

  function updateNotes(value) {
    setNotes(value)
    if (boundSample && value !== boundSample.notes) setBoundSample(null)
  }

  function setCardStatus(cardId, status) {
    setLibrary((current) =>
      current.map((item) => {
        if (item.id !== activeId) return item
        const cards = { ...(item.progress?.cards || {}) }
        if (status === 'new') delete cards[cardId]
        else cards[cardId] = status
        return {
          ...item,
          updatedAt: new Date().toISOString(),
          progress: { ...item.progress, cards },
        }
      }),
    )
  }

  async function build(overrides = {}) {
    if (generating) return
    const sampleId = overrides.sampleId || null
    const sourceNotes = overrides.notes ?? (sampleId ? getSample(sampleId)?.notes || '' : notes)
    const nextDifficulty = overrides.difficulty || difficulty
    const nextCount = overrides.cardCount || cardCount
    if (!sampleId && sourceNotes.trim().length < 80) {
      setError('Paste a fuller lecture — at least a short paragraph — so Study Flow can extract concepts.')
      setView('workspace')
      setTab('notes')
      return
    }

    setGenerating(true)
    setError('')
    try {
      if (sampleId) {
        const existing = library.find(
          (item) => item.sampleId === sampleId && item.options?.difficulty === nextDifficulty && item.options?.cardCount === nextCount,
        )
        if (existing) {
          setActiveId(existing.id)
          setNotes(existing.sourceNotes || sourceNotes)
          setBoundSample(getSample(sampleId))
          setView('workspace')
          setTab('summary')
          setNotice('Opened the saved sample from your library.')
          return
        }
      }

      const resolvedSample = sampleId || (boundSample && sourceNotes === boundSample.notes ? boundSample.id : null)
      const { studySet, notice: nextNotice } = await generateStudySet({
        notes: sourceNotes,
        difficulty: nextDifficulty,
        cardCount: nextCount,
        sampleId: resolvedSample,
      })
      setLibrary((current) => [studySet, ...current])
      setActiveId(studySet.id)
      setNotes(studySet.sourceNotes || sourceNotes)
      setDifficulty(nextDifficulty)
      setCardCount(nextCount)
      if (resolvedSample) setBoundSample(getSample(resolvedSample))
      setView('workspace')
      setTab('summary')
      setNotice(nextNotice || '')
    } catch (err) {
      setView('workspace')
      setTab('notes')
      setError(err?.message || 'Could not build a study set from these notes.')
    } finally {
      setGenerating(false)
    }
  }

  if (view === 'landing') {
    return (
      <Landing
        libraryCount={library.length}
        generating={generating}
        onTrySample={(sampleId) => build({ sampleId })}
        onOpenStudio={openStudio}
        onOpenLibrary={() => {
          setView('workspace')
          setTab(active ? 'summary' : 'notes')
          setDrawer(true)
        }}
      />
    )
  }

  return (
    <div className="min-h-screen lg:grid lg:grid-cols-[300px_minmax(0,1fr)]">
      <aside className="hidden border-r border-slate-200/80 bg-white/70 lg:block">
        <div className="px-4 pt-4">
          <button type="button" onClick={() => setView('landing')} className="rounded-xl text-left">
            <Logo compact />
          </button>
        </div>
        <StudyHistory items={library} activeId={active?.id} onSelect={selectSet} onDelete={deleteSet} onNew={openStudio} />
      </aside>

      <div className="min-w-0">
        <header className="sticky top-0 z-20 border-b border-slate-200/80 bg-paper/90 backdrop-blur">
          <div className="flex items-center gap-3 px-4 py-3">
            <button type="button" className="grid h-10 w-10 place-items-center rounded-full bg-white ring-1 ring-slate-200 lg:hidden" onClick={() => setDrawer(true)} aria-label="Open saved study sets">
              <Menu className="h-4 w-4" />
            </button>
            <button type="button" onClick={() => setView('landing')} className="lg:hidden">
              <Logo compact />
            </button>
            <div className="ml-auto hidden text-right sm:block">
              <p className="text-sm font-semibold">{active ? active.title : 'New study set'}</p>
              <p className="text-xs text-slate-500">{active ? `${active.subject} · ${originLabel(active.origin)}` : 'Paste notes to begin'}</p>
            </div>
          </div>
          <div className="flex gap-1 overflow-x-auto px-4 pb-3">
            {TABS.map((item) => {
              const selected = tab === item.id
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setTab(item.id)}
                  className={`rounded-full px-4 py-2 text-sm font-semibold whitespace-nowrap ${selected ? 'bg-ink text-white' : 'bg-white text-slate-600 ring-1 ring-slate-200'}`}
                >
                  {item.label}
                </button>
              )
            })}
          </div>
        </header>

        <main className="mx-auto max-w-5xl px-4 py-6 sm:px-6">
          {notice ? (
            <div role="status" className="mb-4 flex items-start justify-between gap-3 rounded-2xl bg-indigo-50 px-4 py-3 text-sm text-flow-deep ring-1 ring-indigo-100">
              <p>{notice}</p>
              <button type="button" onClick={() => setNotice('')} aria-label="Dismiss notice" className="font-semibold">
                Close
              </button>
            </div>
          ) : null}
          {storageError ? <p className="mb-4 rounded-2xl bg-amber-50 px-4 py-3 text-sm text-warn ring-1 ring-amber-100">{storageError}</p> : null}

          <div key={tab} className="rise">
            {tab === 'notes' ? (
              <NoteInput
                notes={notes}
                onNotes={updateNotes}
                difficulty={difficulty}
                onDifficulty={setDifficulty}
                cardCount={cardCount}
                onCardCount={setCardCount}
                onSubmit={() => build()}
                onLoadSample={loadSample}
                generating={generating}
                error={error}
                usingOpenAi={hasOpenAiKey()}
              />
            ) : null}
            {tab === 'summary' ? (
              active ? <SummaryView studySet={active} /> : <EmptyState onStudio={openStudio} onSample={() => build({ sampleId: 'cognitive-psychology' })} generating={generating} />
            ) : null}
            {tab === 'cards' ? (
              active ? (
                <FlashcardDeck cards={active.flashcards || EMPTY_CARDS} statusMap={active.progress?.cards || {}} onStatusChange={setCardStatus} />
              ) : (
                <EmptyState onStudio={openStudio} onSample={() => build({ sampleId: 'cognitive-psychology' })} generating={generating} />
              )
            ) : null}
            {tab === 'quiz' ? (
              active ? <QuizEngine questions={active.quiz} onComplete={recordQuiz} /> : <EmptyState onStudio={openStudio} onSample={() => build({ sampleId: 'cognitive-psychology' })} generating={generating} />
            ) : null}
          </div>
        </main>
      </div>

      {drawer ? (
        <div className="fixed inset-0 z-40 lg:hidden">
          <button type="button" className="absolute inset-0 bg-ink/30" aria-label="Close library" onClick={() => setDrawer(false)} />
          <div className="absolute inset-y-0 left-0 flex w-[min(100%,340px)] flex-col bg-paper shadow-2xl">
            <div className="flex items-center justify-between px-4 pt-4">
              <Logo compact />
              <button type="button" aria-label="Close library" onClick={() => setDrawer(false)} className="grid h-10 w-10 place-items-center rounded-full bg-white ring-1 ring-slate-200">
                <X className="h-4 w-4" />
              </button>
            </div>
            <StudyHistory items={library} activeId={active?.id} onSelect={selectSet} onDelete={deleteSet} onNew={openStudio} />
          </div>
        </div>
      ) : null}
    </div>
  )
}

function EmptyState({ onStudio, onSample, generating }) {
  return (
    <div className="rounded-3xl bg-white px-6 py-14 text-center ring-1 ring-slate-200">
      <h2 className="font-serif text-3xl tracking-tight">Build a set to study it</h2>
      <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-600">
        The summary, deck, and quiz all come from the same lecture. Load a sample or paste your own notes in the studio.
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-2">
        <button type="button" onClick={onSample} disabled={generating} className="rounded-full bg-flow px-4 py-2 text-sm font-semibold text-white disabled:opacity-60">
          {generating ? 'Building…' : 'Try Sample Lecture'}
        </button>
        <button type="button" onClick={onStudio} className="rounded-full bg-white px-4 py-2 text-sm font-semibold ring-1 ring-slate-200">
          Go to studio
        </button>
      </div>
    </div>
  )
}

function originLabel(origin) {
  if (origin === 'openai') return 'OpenAI'
  if (origin === 'sample') return 'Sample lecture'
  return 'Local engine'
}
