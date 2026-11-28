export default function Logo({ compact = false }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${compact ? '' : ''}`}>
      <span className="grid h-9 w-9 place-items-center rounded-xl bg-flow text-white shadow-[0_8px_16px_-10px_rgba(81,70,229,0.9)]">
        <svg viewBox="0 0 32 32" className="h-5 w-5" aria-hidden="true">
          <path
            d="M8 7.5h11.2a2.8 2.8 0 0 1 2.8 2.8V24.2a.8.8 0 0 1-1.22.68L16.2 22l-4.58 2.88A.8.8 0 0 1 10.4 24.2V7.5H8z"
            fill="currentColor"
          />
        </svg>
      </span>
      <span className="leading-none">
        <span className="block text-[15px] font-semibold tracking-tight">Study Flow</span>
        {compact ? null : <span className="mt-1 block text-[11px] font-medium uppercase tracking-[0.16em] text-slate-500">Active recall</span>}
      </span>
    </span>
  )
}
