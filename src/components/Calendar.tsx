import { useState } from 'react'
import type { JournalEntry } from '../types'
import { MOOD_CONFIG } from '../types'
import { DayDetail } from './DayDetail'

interface Props {
  entries: JournalEntry[]
  onDateSelect?: (date: string) => void
}

const WEEKDAYS = ['日', '月', '火', '水', '木', '金', '土']

function getDaysInMonth(year: number, month: number): number {
  return new Date(year, month + 1, 0).getDate()
}

function getFirstDayOfWeek(year: number, month: number): number {
  return new Date(year, month, 1).getDay()
}

function toDateString(year: number, month: number, day: number): string {
  return `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`
}

export function Calendar({ entries, onDateSelect }: Props) {
  const today = new Date()
  const [viewYear, setViewYear] = useState(today.getFullYear())
  const [viewMonth, setViewMonth] = useState(today.getMonth())
  const [selectedEntry, setSelectedEntry] = useState<JournalEntry | null>(null)

  const daysInMonth = getDaysInMonth(viewYear, viewMonth)
  const firstDay = getFirstDayOfWeek(viewYear, viewMonth)

  const entryMap = new Map<string, JournalEntry>()
  entries.forEach((e) => entryMap.set(e.date, e))

  const goToPrevMonth = () => {
    if (viewMonth === 0) {
      setViewYear(viewYear - 1)
      setViewMonth(11)
    } else {
      setViewMonth(viewMonth - 1)
    }
  }

  const goToNextMonth = () => {
    if (viewMonth === 11) {
      setViewYear(viewYear + 1)
      setViewMonth(0)
    } else {
      setViewMonth(viewMonth + 1)
    }
  }

  const handleDayClick = (dateStr: string, entry: JournalEntry | undefined) => {
    if (onDateSelect) {
      onDateSelect(dateStr)
    } else if (entry) {
      setSelectedEntry(entry)
    }
  }

  const cells: (number | null)[] = []
  for (let i = 0; i < firstDay; i++) cells.push(null)
  for (let d = 1; d <= daysInMonth; d++) cells.push(d)
  while (cells.length % 7 !== 0) cells.push(null)

  return (
    <div style={{ padding: '0 8px' }}>
      {/* Header */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '16px',
        }}
      >
        <button onClick={goToPrevMonth} style={navBtnStyle} aria-label="前の月">
          ◀
        </button>
        <h2 style={{ fontSize: '22px', fontWeight: 'bold', color: '#333' }}>
          {viewYear}年{viewMonth + 1}月
        </h2>
        <button onClick={goToNextMonth} style={navBtnStyle} aria-label="次の月">
          ▶
        </button>
      </div>

      {/* Weekday headers */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '2px', marginBottom: '4px' }}>
        {WEEKDAYS.map((day, i) => (
          <div
            key={day}
            style={{
              textAlign: 'center',
              fontSize: '16px',
              fontWeight: 'bold',
              color: i === 0 ? '#E74C3C' : i === 6 ? '#3498DB' : '#555',
              padding: '4px 0',
            }}
          >
            {day}
          </div>
        ))}
      </div>

      {/* Day cells */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '2px' }}>
        {cells.map((day, idx) => {
          if (day === null) return <div key={`empty-${idx}`} />

          const dateStr = toDateString(viewYear, viewMonth, day)
          const entry = entryMap.get(dateStr)
          const moods = entry ? (Array.isArray(entry.mood) ? entry.mood : [entry.mood]) : []
          const isToday =
            viewYear === today.getFullYear() &&
            viewMonth === today.getMonth() &&
            day === today.getDate()

          return (
            <button
              key={dateStr}
              onClick={() => handleDayClick(dateStr, entry)}
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                minHeight: '52px',
                border: isToday ? '3px solid #4A90D9' : '1px solid #E0E0E0',
                borderRadius: '8px',
                background: moods.length > 0 ? MOOD_CONFIG[moods[0]].color + '30' : '#FFF',
                cursor: onDateSelect ? 'pointer' : entry ? 'pointer' : 'default',
                padding: '2px',
              }}
              disabled={!onDateSelect && !entry}
              aria-label={`${viewMonth + 1}月${day}日`}
            >
              <span
                style={{
                  fontSize: '14px',
                  fontWeight: isToday ? 'bold' : 'normal',
                  color: '#333',
                }}
              >
                {day}
              </span>
              {moods.length > 0 && (
                <span style={{ fontSize: '20px', lineHeight: 1 }}>
                  {MOOD_CONFIG[moods[0]].emoji}
                </span>
              )}
            </button>
          )
        })}
      </div>

      {selectedEntry && (
        <DayDetail entry={selectedEntry} onClose={() => setSelectedEntry(null)} />
      )}
    </div>
  )
}

const navBtnStyle: React.CSSProperties = {
  fontSize: '24px',
  background: 'none',
  border: '2px solid #CCC',
  borderRadius: '12px',
  padding: '8px 16px',
  cursor: 'pointer',
  minWidth: '48px',
  minHeight: '48px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
}
