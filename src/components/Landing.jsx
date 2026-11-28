import { useState } from 'react'
import { ArrowRight, Check, Library, Sparkles, X } from 'lucide-react'
import Logo from './Logo.jsx'
import { getSample } from '../data/samples.js'

export default function Landing({ libraryCount, generating, onTrySample, onOpenStudio, onOpenLibrary }) {
  return (
    <div className="mx-auto min-h-screen max-w-6xl px-4 pb-16 sm:px-6 lg:px-8">
      <header className="flex items-center justify-between gap-3 py-5">
        <Logo />
        <div className="flex items-center gap-2">
          {libraryCount > 0 ? (
            <button type="button" onClick={onOpenLibrary} className="press inline-flex items-center gap-2 rounded-full bg-white px-3 py-2 text-sm font-semibold ring-1 ring-slate-200">
              <Library className="h-4 w-4" />
              Library · {libraryCount}
            </button>
          ) : null}
          <button type="button" onClick={onOpenStudio} className="press rounded-full bg-ink px-4 py-2 text-sm font-semibold text-white">
            Open studio
          </button>
        </div>
      </header>

      <main className="grid items-center gap-10 py-6 lg:grid-cols-[1.05fr_.95fr] lg:py-10">
        <section>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-flow">For exams, not for rereading</p>
          <h1 className="mt-3 max-w-xl font-serif text-[3.1rem] leading-[0.98] tracking-tight text-ink sm:text-6xl">
            Turn a messy lecture into something you can <span className="italic text-flow">actually</span> remember.
          </h1>
          <p className="mt-5 max-w-lg text-lg leading-8 text-slate-600">
            Paste notes. Get a tight summary, a flip deck, and a quiz that tells you what you missed. Built for active recall, not another wall of highlights.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={() => onTrySample('cognitive-psychology')}
              disabled={generating}
              className="press inline-flex items-center justify-center gap-2 rounded-full bg-flow px-5 py-3 text-sm font-semibold text-white shadow-[0_14px_30px_-16px_rgba(81,70,229,0.95)] disabled:opacity-60"
            >
              <Sparkles className="h-4 w-4" />
              {generating ? 'Building the sample…' : 'Try Sample Lecture'}
            </button>
            <button
              type="button"
              onClick={onOpenStudio}
              className="press inline-flex items-center justify-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold ring-1 ring-slate-200"
            >
              Paste your notes
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
          <button
            type="button"
            onClick={() => onTrySample('macroeconomics')}
            disabled={generating}
            className="mt-4 text-sm font-medium text-slate-500 underline decoration-slate-300 underline-offset-4 hover:text-ink disabled:opacity-60"
          >
            Or try the macroeconomics lecture
          </button>
          <dl className="mt-10 grid max-w-lg grid-cols-3 gap-3">
            {[
              ['8+', 'Core points'],
              ['12', 'Flip cards'],
              ['8', 'Quiz items'],
            ].map(([value, label]) => (
              <div key={label} className="rounded-2xl bg-white px-3 py-3 ring-1 ring-slate-200">
                <dt className="font-serif text-2xl tracking-tight">{value}</dt>
                <dd className="text-xs text-slate-500">{label}</dd>
              </div>
            ))}
          </dl>
        </section>
        <LivePreview />
      </main>

      <section className="grid gap-3 border-t border-slate-200/80 pt-8 md:grid-cols-3">
        {[
          ['01', 'Read once', 'The summary keeps vocabulary, takeaways, and the argument — then copies out as Markdown.'],
          ['02', 'Recall', 'A 3D deck. Space flips, arrows move, and mastered cards stay marked in this browser.'],
          ['03', 'Test', 'Multiple choice with instant color, an explanation, and a retake for the ones you missed.'],
        ].map(([index, title, copy]) => (
          <article key={title} className="rounded-3xl bg-white/80 p-5 ring-1 ring-slate-200">
            <p className="text-xs font-semibold tracking-[0.16em] text-flow">{index}</p>
            <h2 className="mt-2 font-serif text-2xl tracking-tight">{title}</h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">{copy}</p>
          </article>
        ))}
      </section>
    </div>
  )
}

function LivePreview() {
  const sample = getSample('cognitive-psychology')
  const cards = sample.study.flashcards.slice(0, 3)
  const question = sample.study.quiz[0]
  const [cardIndex, setCardIndex] = useState(0)
  const [flipped, setFlipped] = useState(false)
  const [choice, setChoice] = useState(null)
  const card = cards[cardIndex]

  return (
    <div className="rounded-[32px] bg-white p-4 shadow-[0_30px_70px_-36px_rgba(22,26,35,0.55)] ring-1 ring-slate-200 sm:p-5">
      <div className="mb-3 flex items-center justify-between px-1">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">Live preview</p>
        <p className="text-xs text-slate-400">Cognitive psychology</p>
      </div>
      <div className="deck-scene h-56">
        <div className={`deck-card h-full ${flipped ? 'is-flipped' : ''}`}>
          <button type="button" onClick={() => setFlipped((value) => !value)} className="deck-face flex h-full w-full flex-col rounded-3xl bg-paper p-5 text-left ring-1 ring-slate-200">
            <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-400">Front · {cardIndex + 1}/3</span>
            <span className="my-auto font-serif text-2xl leading-tight tracking-tight">{card.front}</span>
            <span className="text-xs text-slate-500">Flip this card</span>
          </button>
          <div className="deck-face back flex h-full flex-col rounded-3xl bg-flow-deep p-5 text-white">
            <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-indigo-200">Back</span>
            <p className="my-auto font-reading text-base leading-7">{card.back}</p>
            <button type="button" onClick={() => setFlipped(false)} className="self-start text-xs font-semibold text-indigo-100">
              Flip back
            </button>
          </div>
        </div>
      </div>
      <div className="mt-3 flex gap-2">
        {cards.map((item, index) => (
          <button
            key={item.front}
            type="button"
            onClick={() => {
              setCardIndex(index)
              setFlipped(false)
            }}
            className={`h-1.5 flex-1 rounded-full ${index === cardIndex ? 'bg-flow' : 'bg-slate-200'}`}
            aria-label={`Preview card ${index + 1}`}
          />
        ))}
      </div>
      <div className="mt-4 rounded-3xl bg-paper p-4">
        <p className="text-sm font-semibold leading-6">{question.question}</p>
        <div className="mt-3 grid gap-2">
          {question.choices.map((option, index) => {
            const revealed = choice !== null
            const correct = index === question.answerIndex
            let tone = 'bg-white ring-slate-200'
            if (revealed && correct) tone = 'bg-emerald-50 ring-good'
            else if (revealed && choice === index) tone = 'bg-rose-50 ring-bad'
            return (
              <button
                key={option}
                type="button"
                disabled={revealed}
                onClick={() => setChoice(index)}
                className={`press flex items-center justify-between gap-3 rounded-2xl px-3 py-2 text-left text-sm ring-1 disabled:cursor-default ${tone}`}
              >
                <span>{option}</span>
                {revealed && correct ? <Check className="h-4 w-4 text-good" /> : null}
                {revealed && choice === index && !correct ? <X className="h-4 w-4 text-bad" /> : null}
              </button>
            )
          })}
        </div>
        {choice !== null ? (
          <p className={`mt-3 text-sm leading-6 ${choice === question.answerIndex ? 'text-good' : 'text-bad'}`}>{question.explanation}</p>
        ) : (
          <button type="button" onClick={() => setChoice(null)} className="mt-3 text-xs text-slate-400">
            Answer to see the explanation
          </button>
        )}
        {choice !== null ? (
          <button type="button" onClick={() => setChoice(null)} className="mt-2 text-xs font-semibold text-flow">
            Reset this question
          </button>
        ) : null}
      </div>
    </div>
  )
}
