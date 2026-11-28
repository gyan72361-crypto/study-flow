import { useRef, useState } from 'react'
import { FileUp, Sparkles, Loader2 } from 'lucide-react'
import { SAMPLES } from '../data/samples.js'

const DIFFICULTIES = [
  { id: 'easy', label: 'Easy', detail: 'Direct definitions' },
  { id: 'medium', label: 'Medium', detail: 'Mixed recall' },
  { id: 'hard', label: 'Hard', detail: 'Traps and application' },
]

export default function NoteInput({
  notes,
  onNotes,
  difficulty,
  onDifficulty,
  cardCount,
  onCardCount,
  onSubmit,
  onLoadSample,
  generating,
  error,
  usingOpenAi,
}) {
  const inputRef = useRef(null)
  const [dragOver, setDragOver] = useState(false)
  const [fileError, setFileError] = useState('')

  function readFile(file) {
    if (!file) return
    const name = file.name.toLowerCase()
    const textLike = name.endsWith('.txt') || name.endsWith('.md') || file.type.startsWith('text') || file.type === ''
    if (!textLike) {
      setFileError('Upload a .txt or .md file.')
      return
    }
    if (file.size > 500_000) {
      setFileError('That file is over 500 KB. Paste a shorter excerpt.')
      return
    }
    const reader = new FileReader()
    reader.onload = () => {
      setFileError('')
      onNotes(String(reader.result || ''))
    }
    reader.onerror = () => setFileError('Could not read that file.')
    reader.readAsText(file)
  }

  const shownError = fileError || error

  return (
    <form
      className="grid gap-5"
      onSubmit={(event) => {
        event.preventDefault()
        if (!generating) onSubmit()
      }}
    >
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="font-serif text-3xl tracking-tight">Note studio</h2>
          <p className="mt-1 max-w-xl text-sm text-slate-600">
            Paste a lecture, drop a text file, or load a sample. Study Flow will build a summary, a card deck, and a scored quiz.
          </p>
        </div>
        <span className="rounded-full bg-white px-3 py-1 text-xs font-medium text-slate-600 ring-1 ring-slate-200">
          {usingOpenAi ? 'OpenAI connected' : 'Local engine ready'}
        </span>
      </div>

      <div className="flex flex-wrap gap-2">
        {SAMPLES.map((sample) => (
          <button
            key={sample.id}
            type="button"
            onClick={() => onLoadSample(sample.id)}
            className="press rounded-full bg-white px-3 py-1.5 text-sm font-medium text-flow ring-1 ring-indigo-100 hover:bg-indigo-50"
          >
            Load {sample.label}
          </button>
        ))}
      </div>

      <div
        className={`rounded-3xl bg-white p-3 shadow-[0_16px_40px_-28px_rgba(22,26,35,0.45)] ring-1 ${dragOver ? 'ring-flow' : 'ring-slate-200'}`}
        onDragOver={(event) => {
          event.preventDefault()
          setDragOver(true)
        }}
        onDragLeave={() => setDragOver(false)}
        onDrop={(event) => {
          event.preventDefault()
          setDragOver(false)
          readFile(event.dataTransfer.files?.[0])
        }}
      >
        <label htmlFor="lecture-notes" className="sr-only">
          Lecture notes
        </label>
        <textarea
          id="lecture-notes"
          value={notes}
          onChange={(event) => onNotes(event.target.value)}
          placeholder="Paste lecture notes here. Headings and “Term: definition” lines produce the cleanest cards."
          className="notebook min-h-[280px] w-full resize-y rounded-2xl bg-transparent px-4 py-2 text-[16px] text-ink outline-none font-reading placeholder:font-sans placeholder:text-slate-400"
        />
        <div className="mt-2 flex flex-wrap items-center justify-between gap-3 px-2 pb-1">
          <p className="text-xs text-slate-500">{notes.trim().length.toLocaleString()} characters · .txt and .md</p>
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            className="press inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-sm font-medium text-slate-700 ring-1 ring-slate-200 hover:bg-slate-50"
          >
            <FileUp className="h-4 w-4" />
            Upload notes
          </button>
          <input
            ref={inputRef}
            type="file"
            accept=".txt,.md,text/plain,text/markdown"
            className="hidden"
            onChange={(event) => {
              readFile(event.target.files?.[0])
              event.target.value = ''
            }}
          />
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-[1.4fr_.8fr]">
        <fieldset>
          <legend className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">Quiz difficulty</legend>
          <div className="mt-2 grid grid-cols-3 gap-2">
            {DIFFICULTIES.map((item) => {
              const active = difficulty === item.id
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => onDifficulty(item.id)}
                  className={`press rounded-2xl px-3 py-3 text-left ring-1 ${active ? 'bg-flow text-white ring-flow' : 'bg-white text-ink ring-slate-200 hover:ring-slate-300'}`}
                >
                  <span className="block text-sm font-semibold">{item.label}</span>
                  <span className={`mt-0.5 block text-xs ${active ? 'text-indigo-100' : 'text-slate-500'}`}>{item.detail}</span>
                </button>
              )
            })}
          </div>
        </fieldset>
        <label className="block rounded-2xl bg-white px-4 py-3 ring-1 ring-slate-200">
          <span className="flex items-center justify-between text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">
            Flashcards
            <span className="text-sm font-semibold tracking-normal text-ink">{cardCount}</span>
          </span>
          <input
            type="range"
            min="6"
            max="12"
            step="2"
            value={cardCount}
            onChange={(event) => onCardCount(Number(event.target.value))}
            className="mt-4 w-full accent-flow"
          />
          <span className="mt-1 flex justify-between text-[11px] text-slate-400">
            <span>6</span>
            <span>12</span>
          </span>
        </label>
      </div>

      {shownError ? (
        <p role="alert" className="rounded-2xl bg-red-50 px-4 py-3 text-sm text-bad ring-1 ring-red-100">
          {shownError}
        </p>
      ) : null}

      <div className="flex flex-wrap items-center gap-3">
        <button
          type="submit"
          disabled={generating || notes.trim().length < 80}
          className="press inline-flex items-center gap-2 rounded-full bg-flow px-5 py-3 text-sm font-semibold text-white shadow-[0_12px_24px_-14px_rgba(81,70,229,0.95)] disabled:cursor-not-allowed disabled:opacity-50"
        >
          {generating ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
          {generating ? 'Extracting concepts…' : 'Build study set'}
        </button>
        <p className="text-xs text-slate-500">
          {usingOpenAi
            ? 'Your key stays in the browser request. If OpenAI fails, the local engine takes over.'
            : 'No API key detected. Generation stays on this device.'}
        </p>
      </div>
    </form>
  )
}
