import { useState } from 'react'
import { Check, Copy } from 'lucide-react'
import { copyText, highlightTerms } from '../lib/format.js'
import { summaryToMarkdown } from '../lib/markdown.js'

const TONE = {
  flow: { bar: 'bg-flow', chip: 'bg-indigo-50 text-flow', label: 'text-flow' },
  good: { bar: 'bg-good', chip: 'bg-emerald-50 text-good', label: 'text-good' },
  warn: { bar: 'bg-warn', chip: 'bg-amber-50 text-warn', label: 'text-warn' },
  bad: { bar: 'bg-bad', chip: 'bg-rose-50 text-bad', label: 'text-bad' },
}

const TAG = {
  concept: 'Concept',
  process: 'Process',
  evidence: 'Evidence',
}

export default function SummaryView({ studySet }) {
  const [copied, setCopied] = useState(false)
  const terms = studySet?.summary?.vocabulary?.map((item) => item.term) || []

  async function onCopy() {
    const ok = await copyText(summaryToMarkdown(studySet))
    if (!ok) return
    setCopied(true)
    window.setTimeout(() => setCopied(false), 1800)
  }

  if (!studySet) return null
  const { summary } = studySet

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1.4fr)_minmax(280px,.8fr)]">
      <article className="rounded-3xl bg-white p-6 shadow-[0_18px_40px_-32px_rgba(22,26,35,0.5)] ring-1 ring-slate-200 md:p-8">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-flow">{studySet.subject}</p>
            <h2 className="mt-2 font-serif text-3xl tracking-tight md:text-4xl">{studySet.title}</h2>
          </div>
          <button
            type="button"
            onClick={onCopy}
            className="press inline-flex items-center gap-2 rounded-full bg-slate-50 px-3 py-2 text-sm font-semibold text-ink ring-1 ring-slate-200 hover:bg-white"
          >
            {copied ? <Check className="h-4 w-4 text-good" /> : <Copy className="h-4 w-4" />}
            {copied ? 'Copied' : 'Copy Markdown'}
          </button>
        </div>
        <p className="mt-5 font-reading text-[17px] leading-8 text-slate-700">{summary.overview}</p>
        <ul className="mt-6 space-y-3">
          {summary.bullets.map((bullet) => (
            <li key={bullet.text} className="flex gap-3 rounded-2xl bg-paper/80 px-3 py-3">
              <span className="mt-0.5 shrink-0 rounded-full bg-white px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-slate-500 ring-1 ring-slate-200">
                {TAG[bullet.tag] || 'Concept'}
              </span>
              <p className="font-reading text-[16px] leading-7 text-ink">
                <Highlighted text={bullet.text} terms={terms} />
              </p>
            </li>
          ))}
        </ul>
      </article>

      <aside className="grid content-start gap-4">
        <section className="rounded-3xl bg-white p-5 ring-1 ring-slate-200">
          <h3 className="text-sm font-semibold">Key takeaways</h3>
          <ul className="mt-3 space-y-3">
            {summary.takeaways.map((item) => {
              const tone = TONE[item.tone] || TONE.flow
              return (
                <li key={item.text} className="overflow-hidden rounded-2xl bg-paper ring-1 ring-slate-100">
                  <div className={`h-1 ${tone.bar}`} />
                  <div className="px-3 py-3">
                    <p className={`text-[11px] font-semibold uppercase tracking-[0.14em] ${tone.label}`}>{item.label}</p>
                    <p className="mt-1 text-sm leading-6 text-ink">{item.text}</p>
                  </div>
                </li>
              )
            })}
          </ul>
        </section>
        <section className="rounded-3xl bg-white p-5 ring-1 ring-slate-200">
          <h3 className="text-sm font-semibold">Vocabulary</h3>
          <ul className="mt-3 space-y-3">
            {summary.vocabulary.map((item) => (
              <li key={item.term}>
                <p className="text-sm font-semibold text-flow">{item.term}</p>
                <p className="mt-0.5 text-sm leading-6 text-slate-600">{item.definition}</p>
              </li>
            ))}
          </ul>
        </section>
      </aside>
    </div>
  )
}

function Highlighted({ text, terms }) {
  const parts = highlightTerms(text, terms)
  return parts.map((part, index) =>
    part.mark ? (
      <mark key={`${part.text}-${index}`} className="rounded bg-[#efeaff] px-1 text-flow-deep">
        {part.text}
      </mark>
    ) : (
      <span key={`${part.text}-${index}`}>{part.text}</span>
    ),
  )
}
