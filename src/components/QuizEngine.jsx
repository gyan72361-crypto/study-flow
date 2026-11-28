import { useEffect, useMemo, useRef, useState } from 'react'
import { Check, RotateCcw, X } from 'lucide-react'

const LETTERS = ['A', 'B', 'C', 'D']

export default function QuizEngine({ questions, onComplete }) {
  const source = useMemo(() => (Array.isArray(questions) ? questions : []), [questions])
  const [session, setSession] = useState(source)
  const [index, setIndex] = useState(0)
  const [responses, setResponses] = useState({})
  const [mode, setMode] = useState('full')

  useEffect(() => {
    setSession(source)
    setIndex(0)
    setResponses({})
    setMode('full')
  }, [source])

  const question = session[index]
  const answeredCount = session.filter((item) => responses[item.id] !== undefined).length
  const correctCount = session.filter((item) => responses[item.id] === item.answerIndex).length
  const finished = session.length > 0 && answeredCount === session.length
  const selected = question ? responses[question.id] : undefined
  const revealed = selected !== undefined
  const progress = session.length ? Math.round((answeredCount / session.length) * 100) : 0
  const reported = useRef('')

  useEffect(() => {
    if (!finished) {
      reported.current = ''
      return
    }
    const missedIds = session.filter((item) => responses[item.id] !== item.answerIndex).map((item) => item.id)
    const key = `${mode}:${session.map((item) => `${item.id}:${responses[item.id]}`).join('|')}`
    if (reported.current === key) return
    reported.current = key
    onComplete?.({ correct: correctCount, total: session.length, missedIds, mode })
  }, [finished, session, responses, correctCount, mode, onComplete])

  useEffect(() => {
    function onKey(event) {
      const tag = event.target?.tagName
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return
      if (!question) return
      const number = Number(event.key)
      if (!revealed && number >= 1 && number <= question.choices.length) {
        event.preventDefault()
        choose(question, number - 1)
      } else if ((event.code === 'ArrowRight' || event.code === 'Enter') && revealed) {
        event.preventDefault()
        go(1)
      } else if (event.code === 'ArrowLeft') {
        event.preventDefault()
        go(-1)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  function choose(item, choiceIndex) {
    if (responses[item.id] !== undefined) return
    setResponses((current) => ({ ...current, [item.id]: choiceIndex }))
  }

  function go(direction) {
    setIndex((current) => Math.min(session.length - 1, Math.max(0, current + direction)))
  }

  function retakeMissed() {
    const missed = session.filter((item) => responses[item.id] !== item.answerIndex)
    if (!missed.length) return
    setSession(missed)
    setResponses({})
    setIndex(0)
    setMode('missed')
  }

  function retakeFull() {
    setSession(source)
    setResponses({})
    setIndex(0)
    setMode('full')
  }

  if (!question) {
    return <p className="text-sm text-slate-600">This study set has no quiz questions yet.</p>
  }

  const scoreTone = finished ? (correctCount / session.length >= 0.8 ? 'bg-good' : correctCount / session.length >= 0.5 ? 'bg-warn' : 'bg-bad') : 'bg-flow'

  return (
    <div className="mx-auto grid max-w-3xl gap-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="font-serif text-3xl tracking-tight">{mode === 'missed' ? 'Missed questions' : 'Practice quiz'}</h2>
          <p className="mt-1 text-sm text-slate-600">
            {correctCount} correct · {answeredCount} of {session.length} answered
          </p>
        </div>
        <p className="text-sm font-medium text-slate-500">
          {index + 1} / {session.length}
          <span className="ml-2 rounded-full bg-white px-2 py-0.5 text-xs uppercase tracking-wide text-slate-500 ring-1 ring-slate-200">
            {question.level}
          </span>
        </p>
      </div>

      <div className="meter h-2 overflow-hidden rounded-full bg-slate-200/80" aria-valuenow={progress} aria-valuemin={0} aria-valuemax={100} role="progressbar">
        <span className={`block h-full rounded-full ${scoreTone}`} style={{ width: `${progress}%` }} />
      </div>

      <div className={`rounded-3xl bg-white p-5 ring-1 ring-slate-200 sm:p-7 ${revealed ? 'answer-pop' : ''}`}>
        <h3 className="font-serif text-2xl leading-snug tracking-tight">{question.question}</h3>
        <div className="mt-5 grid gap-2.5" role="listbox" aria-label="Answer choices">
          {question.choices.map((choice, choiceIndex) => {
            const isSelected = selected === choiceIndex
            const isAnswer = question.answerIndex === choiceIndex
            let tone = 'bg-paper text-ink ring-slate-200 hover:ring-flow/40'
            if (revealed && isAnswer) tone = 'bg-emerald-50 text-ink ring-good'
            else if (revealed && isSelected) tone = 'bg-rose-50 text-ink ring-bad'
            return (
              <button
                key={`${question.id}-${choice}`}
                type="button"
                role="option"
                aria-selected={isSelected}
                disabled={revealed}
                onClick={() => choose(question, choiceIndex)}
                className={`press flex items-start gap-3 rounded-2xl px-3 py-3 text-left ring-1 disabled:cursor-default ${tone}`}
              >
                <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full bg-white text-xs font-semibold ring-1 ring-slate-200">
                  {LETTERS[choiceIndex] || choiceIndex + 1}
                </span>
                <span className="text-sm leading-6">{choice}</span>
                {revealed && isAnswer ? <Check className="ml-auto mt-1 h-4 w-4 shrink-0 text-good" /> : null}
                {revealed && isSelected && !isAnswer ? <X className="ml-auto mt-1 h-4 w-4 shrink-0 text-bad" /> : null}
              </button>
            )
          })}
        </div>
        {revealed ? (
          <div
            role="status"
            className={`mt-4 rounded-2xl px-4 py-3 text-sm leading-6 ${selected === question.answerIndex ? 'bg-emerald-50 text-emerald-950' : 'bg-rose-50 text-rose-950'}`}
          >
            <p className="font-semibold">{selected === question.answerIndex ? 'Correct' : 'Not quite'}</p>
            <p className="mt-1">{question.explanation}</p>
          </div>
        ) : (
          <p className="mt-4 text-xs text-slate-500">Keys 1–{question.choices.length} answer · Enter moves on</p>
        )}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <button type="button" onClick={() => go(-1)} disabled={index === 0} className="rounded-full px-4 py-2 text-sm font-semibold text-slate-600 disabled:opacity-40">
          Previous
        </button>
        {revealed && index < session.length - 1 ? (
          <button type="button" onClick={() => go(1)} className="press rounded-full bg-ink px-4 py-2 text-sm font-semibold text-white">
            Next question
          </button>
        ) : null}
      </div>

      {finished ? (
        <section className="rounded-3xl bg-white p-6 ring-1 ring-slate-200">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-flow">Score</p>
          <p className="mt-2 font-serif text-4xl tracking-tight">
            {correctCount}
            <span className="text-2xl text-slate-400">/{session.length}</span>
          </p>
          <p className="mt-2 text-sm text-slate-600">
            {correctCount === session.length
              ? 'Clean sweep. The deck is the place to keep the trace warm.'
              : `${session.length - correctCount} still need a second look.`}
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {session.some((item) => responses[item.id] !== item.answerIndex) ? (
              <button type="button" onClick={retakeMissed} className="press inline-flex items-center gap-2 rounded-full bg-warn px-4 py-2 text-sm font-semibold text-white">
                <RotateCcw className="h-4 w-4" />
                Retake missed questions
              </button>
            ) : null}
            <button type="button" onClick={retakeFull} className="press inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold ring-1 ring-slate-200">
              Retake full quiz
            </button>
          </div>
        </section>
      ) : null}
    </div>
  )
}
