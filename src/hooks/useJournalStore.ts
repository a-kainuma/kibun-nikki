import { useState, useCallback, useEffect } from 'react'
import type { JournalEntry } from '../types'

const STORAGE_KEY = 'mood-journal-entries'

function loadEntries(): JournalEntry[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

function saveEntries(entries: JournalEntry[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(entries))
}

export function useJournalStore() {
  const [entries, setEntries] = useState<JournalEntry[]>(loadEntries)

  useEffect(() => {
    saveEntries(entries)
  }, [entries])

  const getEntry = useCallback(
    (date: string) => entries.find((e) => e.date === date),
    [entries]
  )

  const upsertEntry = useCallback((entry: JournalEntry) => {
    setEntries((prev) => {
      const idx = prev.findIndex((e) => e.date === entry.date)
      if (idx >= 0) {
        const next = [...prev]
        next[idx] = entry
        return next
      }
      return [...prev, entry]
    })
  }, [])

  const deleteEntry = useCallback((date: string) => {
    setEntries((prev) => prev.filter((e) => e.date !== date))
  }, [])

  return { entries, getEntry, upsertEntry, deleteEntry }
}
