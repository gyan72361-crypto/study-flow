import { Trash2 } from 'lucide-react'
import { useState } from 'react'
import { formatWhen, lastQuiz, masteryStats } from '../lib/format.js'

export default function StudyHistory({ items, activeId, onSelect, onDelete, onNew }) {
  const [pendingId, setPendingId] = useState(null)

  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between gap-3 px-4 pb-3 pt-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">Library</p>
          <h2 className="text-lg font-semibold tracking-tight">Saved sets</h2>
        </div>
        <button type="button" onClick={onNew} className="rounded-full bg-flow px-3 py-1.5 text-xs font-semibold text-white">
          New
        </button>
      </div>
      <div className="flex-1 space-y-2 overflow-y-auto px-3 pb-4">
        {items.length === 0 ? (
          <div className="rounded-2xl bg-white px-4 py-5 text-sm leading-6 text-slate-600 ring-1 ring-slate-200">
            Nothing saved yet. Build a set from the studio, and it will stay in this browser.
          </div>
        ) : (
          items.map((item) => {
            const stats = masteryStats(item)
            const quiz = lastQuiz(item)
            const active = item.id === activeId
            return (
              <div key={item.id} className={`rounded-2xl p-3 ring-1 ${active ? 'bg-indigo-50 ring-flow/30' : 'bg-white ring-slate-200'}`}>
                <button type="button" onClick={() => onSelect(item.id)} className="w-full text-left">
                  <span className="block text-sm font-semibold leading-5">{item.title}</span>
                  <span className="mt-1 block text-xs text-slate-500">
                    {item.subject} · {formatWhen(item.updatedAt || item.createdAt)}
                  </span>
                  <span className="mt-2 flex flex-wrap gap-2 text-[11px] font-medium">
                    <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-good">
                      {stats.mastered}/{stats.total} mastered
                    </span>
                    {quiz ? (
                      <span className="rounded-full bg-slate-100 px-2 py-0.5 text-slate-600">
                        Quiz {quiz.correct}/{quiz.total}
                      </span>
                    ) : (
                      <span className="rounded-full bg-slate-100 px-2 py-0.5 text-slate-500">No quiz yet</span>
                    )}
                  </span>
                </button>
                <div className="mt-2 flex justify-end">
                  {pendingId === item.id ? (
                    <span className="flex items-center gap-2 text-xs">
                      <button type="button" onClick={() => { onDelete(item.id); setPendingId(null) }} className="font-semibold text-bad">
                        Delete
                      </button>
                      <button type="button" onClick={() => setPendingId(null)} className="font-semibold text-slate-500">
                        Keep
                      </button>
                    </span>
                  ) : (
                    <button type="button" aria-label={`Delete ${item.title}`} onClick={() => setPendingId(item.id)} className="rounded-full p-1.5 text-slate-400 hover:bg-rose-50 hover:text-bad">
                      <Trash2 className="h-4 w-4" />
                    </button>
                  )}
                </div>
              </div>
            )
          })
        )}
      </div>
    </div>
  )
}
