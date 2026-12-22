import React, { useState } from 'react'
import { CalendarPlus, X, CheckCircle2 } from 'lucide-react'

function suggestNextSession(sessions = []) {
  // Find the highest ending year across existing sessions (e.g. "2026/2027" -> "2027/2028")
  let maxEndYear = new Date().getFullYear()
  sessions.forEach(s => {
    const match = String(s).match(/(\d{4})\s*[/\-]\s*(\d{4})/)
    if (match) {
      const endYear = parseInt(match[2], 10)
      if (!isNaN(endYear) && endYear >= maxEndYear) {
        maxEndYear = endYear
      }
    }
  })
  return `${maxEndYear}/${maxEndYear + 1}`
}

export default function SessionModal({ existingSessions = [], onSave, onClose }) {
  const [sessionName, setSessionName] = useState(() => suggestNextSession(existingSessions))
  const [switchImmediately, setSwitchImmediately] = useState(true)
  const [resetToFirstTerm, setResetToFirstTerm] = useState(true)
  const [error, setError] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    const cleaned = sessionName.trim()
    if (!cleaned) {
      setError('Please enter a session name (e.g. 2027/2028).')
      return
    }
    if (existingSessions.some(s => s.toLowerCase() === cleaned.toLowerCase())) {
      setError(`Session "${cleaned}" already exists. Choose a different name or switch to it.`)
      return
    }

    onSave({
      sessionName: cleaned,
      switchImmediately,
      resetToFirstTerm: switchImmediately && resetToFirstTerm
    })
  }

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 shadow-2xl relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800 transition-colors cursor-pointer"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 rounded-xl bg-sky-500/10 border border-sky-500/20 flex items-center justify-center text-sky-400">
            <CalendarPlus className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-white">Create New Academic Session</h3>
            <p className="text-xs text-slate-400">Start a fresh academic year while preserving past records</p>
          </div>
        </div>

        {error && (
          <div className="mb-4 p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-xs font-medium">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
              Academic Session Name *
            </label>
            <input
              type="text"
              required
              autoFocus
              placeholder="e.g. 2027/2028"
              value={sessionName}
              onChange={(e) => {
                setSessionName(e.target.value)
                if (error) setError('')
              }}
              className="w-full px-4 py-2.5 bg-slate-800 border border-slate-700 rounded-xl text-white text-sm font-semibold focus:outline-none focus:border-sky-500 transition-colors"
            />
            <p className="text-[11px] text-slate-500 mt-1.5">
              Format: <span className="font-mono">YYYY/YYYY</span> (example: 2027/2028)
            </p>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-800/60 border border-slate-700/80 space-y-2.5">
            <label className="flex items-start gap-2.5 cursor-pointer">
              <input
                type="checkbox"
                checked={switchImmediately}
                onChange={(e) => setSwitchImmediately(e.target.checked)}
                className="mt-0.5 accent-sky-500 w-4 h-4 cursor-pointer"
              />
              <div>
                <span className="text-xs font-bold text-white block">Switch to this session immediately</span>
                <span className="text-[11px] text-slate-400 block">
                  Previous sessions and all their grades remain safely archived.
                </span>
              </div>
            </label>

            {switchImmediately && (
              <label className="flex items-start gap-2.5 cursor-pointer pt-2 border-t border-slate-700/60">
                <input
                  type="checkbox"
                  checked={resetToFirstTerm}
                  onChange={(e) => setResetToFirstTerm(e.target.checked)}
                  className="mt-0.5 accent-sky-500 w-4 h-4 cursor-pointer"
                />
                <div>
                  <span className="text-xs font-semibold text-slate-200 block">Start at First Term (T1)</span>
                  <span className="text-[11px] text-slate-400 block">
                    Recommended when beginning a new academic session.
                  </span>
                </div>
              </label>
            )}
          </div>

          <div className="flex items-start gap-2 text-[11px] text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 p-2.5 rounded-xl">
            <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
            <span>
              Your classes, subjects, staff accounts, and student roster stay intact so you can switch back to any past session at any time.
            </span>
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-xl border border-slate-700 text-slate-300 hover:bg-slate-800 text-sm font-medium transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-sm font-bold shadow-lg shadow-sky-600/25 transition-all cursor-pointer"
            >
              Create Session
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
