import { useEffect, useMemo, useState } from 'react'
import { ChevronLeft, ChevronRight, Keyboard, RotateCcw, Shuffle } from 'lucide-react'
import { masteryStats } from '../lib/format.js'

const FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'review', label: 'Review' },
  { id: 'mastered', label: 'Mastered' },
]

export default function FlashcardDeck({ cards, statusMap, onStatusChange }) {
  const [index, setIndex] = useState(0)
  const [flipped, setFlipped] = useState(false)
  const [order, setOrder] = useState(() => cards.map((card) => card.id))
  const [shuffled, setShuffled] = useState(false)
  const [filter, setFilter] = useState('all')

  useEffect(() => {
    setOrder(cards.map((card) => card.id))
    setIndex(0)
    setFlipped(false)
    setShuffled(false)
    setFilter('all')
  }, [cards])

  const visibleIds = useMemo(() => {
    return order.filter((id) => {
      const status = statusMap?.[id]
      if (filter === 'review') return status === 'review'
      if (filter === 'mastered') return status === 'mastered'
      return true
    })
  }, [order, filter, statusMap])

  useEffect(() => {
    setIndex(0)
    setFlipped(false)
  }, [filter])

  const safeIndex = visibleIds.length ? Math.min(index, visibleIds.length - 1) : 0
  const card = cards.find((item) => item.id === visibleIds[safeIndex])
  const stats = masteryStats({ flashcards: cards, progress: { cards: statusMap } })

  useEffect(() => {
    function onKey(event) {
      const tag = event.target?.tagName
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || event.target?.isContentEditable) return
      if (event.code === 'Space') {
        if (event.target?.closest?.('button, a')) return
        event.preventDefault()
        setFlipped((value) => !value)
      } else if (event.code === 'ArrowRight') {
        event.preventDefault()
        step(1)
      } else if (event.code === 'ArrowLeft') {
        event.preventDefault()
        step(-1)
      } else if (event.key === 'm' || event.key === 'M') {
        if (card) mark(card.id, 'mastered')
      } else if (event.key === 'r' || event.key === 'R') {
        if (card) mark(card.id, 'review')
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  function step(direction) {
    if (!visibleIds.length) return
    setFlipped(false)
    setIndex((current) => {
      const base = Math.min(current, visibleIds.length - 1)
      return (base + direction + visibleIds.length) % visibleIds.length
    })
  }

  function mark(cardId, status) {
    const next = statusMap?.[cardId] === status ? 'new' : status
    onStatusChange(cardId, next)
    if (next !== 'new' && visibleIds.length > 1) {
      window.setTimeout(() => step(1), 160)
    }
  }

  function toggleShuffle() {
    setFlipped(false)
    setIndex(0)
    if (shuffled) {
      setOrder(cards.map((item) => item.id))
      setShuffled(false)
      return
    }
    setOrder(shuffle(cards.map((item) => item.id)))
    setShuffled(true)
  }

  return (
    <div className="mx-auto grid max-w-3xl gap-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-serif text-3xl tracking-tight">Flashcard deck</h2>
          <p className="mt-1 text-sm text-slate-600">
            {stats.mastered} mastered · {stats.review} to review · {stats.fresh} new
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          {FILTERS.map((item) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={filter === item.id}
              onClick={() => setFilter(item.id)}
              className={`rounded-full px-3 py-1.5 text-sm font-medium ring-1 ${filter === item.id ? 'bg-ink text-white ring-ink' : 'bg-white text-slate-600 ring-slate-200'}`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <div className="h-2 overflow-hidden rounded-full bg-slate-200/80">
        <div
          className="h-full rounded-full bg-good transition-all duration-500"
          style={{ width: `${stats.total ? (stats.mastered / stats.total) * 100 : 0}%` }}
        />
      </div>

      {card ? (
        <>
          <div className="deck-scene relative mx-auto h-[360px] w-full sm:h-[400px]">
            <div className="absolute inset-x-6 top-3 h-[92%] rounded-[28px] bg-white/70 ring-1 ring-slate-200" />
            <div className="absolute inset-x-3 top-1.5 h-[94%] rounded-[28px] bg-white/90 ring-1 ring-slate-200" />
            <div
              className={`deck-card relative h-full ${flipped ? 'is-flipped' : ''}`}
              onClick={() => setFlipped((value) => !value)}
              onKeyDown={(event) => {
                if (event.code === 'Space' || event.code === 'Enter') {
                  event.preventDefault()
                  event.stopPropagation()
                  setFlipped((value) => !value)
                }
              }}
              role="button"
              tabIndex={0}
              aria-label={flipped ? 'Card back. Activate to flip to the front.' : 'Card front. Activate to flip to the back.'}
            >
              <div className="deck-face flex flex-col rounded-[28px] bg-white p-6 shadow-[0_24px_50px_-28px_rgba(22,26,35,0.55)] ring-1 ring-slate-200 sm:p-8">
                <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-[0.14em] text-slate-400">
                  <span>Front</span>
                  <span>
                    {safeIndex + 1} / {visibleIds.length}
                  </span>
                </div>
                <p className="my-auto font-serif text-3xl leading-tight tracking-tight sm:text-4xl">{card.front}</p>
                <p className="text-sm text-slate-500">Click or press Space to flip</p>
              </div>
              <div className="deck-face back flex flex-col rounded-[28px] bg-flow-deep p-6 text-white shadow-[0_24px_50px_-28px_rgba(51,44,138,0.7)] sm:p-8">
                <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-[0.14em] text-indigo-200">
                  <span>Back</span>
                  {card.hint ? <span className="normal-case tracking-normal text-indigo-100">{card.hint}</span> : null}
                </div>
                <p className="my-auto font-reading text-xl leading-8 sm:text-2xl">{card.back}</p>
                <p className="text-sm text-indigo-200">Space flips it back</p>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2">
            <IconButton label="Previous card" onClick={() => step(-1)}>
              <ChevronLeft className="h-4 w-4" />
            </IconButton>
            <button
              type="button"
              onClick={() => mark(card.id, 'review')}
              className={`press rounded-full px-4 py-2 text-sm font-semibold ring-1 ${statusMap?.[card.id] === 'review' ? 'bg-warn text-white ring-warn' : 'bg-amber-50 text-warn ring-amber-200'}`}
            >
              Review again
            </button>
            <button
              type="button"
              onClick={() => mark(card.id, 'mastered')}
              className={`press rounded-full px-4 py-2 text-sm font-semibold ring-1 ${statusMap?.[card.id] === 'mastered' ? 'bg-good text-white ring-good' : 'bg-emerald-50 text-good ring-emerald-200'}`}
            >
              Mastered
            </button>
            <IconButton label="Next card" onClick={() => step(1)}>
              <ChevronRight className="h-4 w-4" />
            </IconButton>
          </div>
        </>
      ) : (
        <div className="rounded-3xl bg-white px-6 py-16 text-center ring-1 ring-slate-200">
          <p className="font-serif text-2xl">No cards in this filter</p>
          <button type="button" onClick={() => setFilter('all')} className="mt-4 text-sm font-semibold text-flow">
            Show the full deck
          </button>
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-3 text-sm text-slate-500">
        <p className="inline-flex items-center gap-2">
          <Keyboard className="h-4 w-4" />
          Space flip · arrows move · M mastered · R review
        </p>
        <button type="button" onClick={toggleShuffle} className="press inline-flex items-center gap-2 rounded-full bg-white px-3 py-1.5 font-medium text-ink ring-1 ring-slate-200">
          {shuffled ? <RotateCcw className="h-4 w-4" /> : <Shuffle className="h-4 w-4" />}
          {shuffled ? 'Restore order' : 'Shuffle'}
        </button>
      </div>

      <div className="flex flex-wrap justify-center gap-1.5" aria-hidden="true">
        {visibleIds.map((id, dotIndex) => {
          const status = statusMap?.[id]
          const color = status === 'mastered' ? 'bg-good' : status === 'review' ? 'bg-warn' : 'bg-slate-300'
          return <span key={id} className={`h-1.5 rounded-full ${dotIndex === safeIndex ? `w-6 ${color}` : `w-1.5 ${color}`}`} />
        })}
      </div>
    </div>
  )
}

function IconButton({ children, label, onClick }) {
  return (
    <button type="button" aria-label={label} onClick={onClick} className="press grid h-10 w-10 place-items-center rounded-full bg-white ring-1 ring-slate-200">
      {children}
    </button>
  )
}

function shuffle(list) {
  const next = [...list]
  for (let index = next.length - 1; index > 0; index -= 1) {
    const swap = Math.floor(Math.random() * (index + 1))
    ;[next[index], next[swap]] = [next[swap], next[index]]
  }
  return next
}
