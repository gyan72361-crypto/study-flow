import { safeJsonParse, sanitizeStoredSet } from './schema.js'

export const LIBRARY_KEY = 'studyflow.library.v1'
export const ACTIVE_KEY = 'studyflow.active.v1'

export function loadLibrary() {
  try {
    const { ok, value } = safeJsonParse(localStorage.getItem(LIBRARY_KEY) || '')
    if (!ok || !Array.isArray(value)) return []
    return value.map(sanitizeStoredSet).filter(Boolean)
  } catch {
    return []
  }
}

export function saveLibrary(sets) {
  const payload = JSON.stringify(Array.isArray(sets) ? sets : [])
  localStorage.setItem(LIBRARY_KEY, payload)
}

export function loadActiveId() {
  try {
    const value = localStorage.getItem(ACTIVE_KEY)
    return typeof value === 'string' && value ? value : null
  } catch {
    return null
  }
}

export function saveActiveId(id) {
  try {
    if (!id) localStorage.removeItem(ACTIVE_KEY)
    else localStorage.setItem(ACTIVE_KEY, id)
  } catch {
    /* Ignore private-mode storage failures. The session still works. */
  }
}
