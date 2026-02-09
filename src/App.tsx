import { useState, useEffect } from 'react'
import type { Mood, BodyCondition, Tab } from './types'
import { useJournalStore } from './hooks/useJournalStore'
import { MoodSelector } from './components/MoodSelector'
import { BodyConditionSelector } from './components/BodyConditionSelector'
import { MemoInput } from './components/MemoInput'
import { Calendar } from './components/Calendar'
import { Settings } from './components/Settings'
import { TabBar } from './components/TabBar'

function toDateString(d: Date): string {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

function parseDateString(s: string): Date {
  return new Date(s + 'T00:00:00')
}

function formatDate(s: string): string {
  const d = parseDateString(s)
  return `${d.getFullYear()}年${d.getMonth() + 1}月${d.getDate()}日`
}

function shiftDate(dateStr: string, days: number): string {
  const d = parseDateString(dateStr)
  d.setDate(d.getDate() + days)
  return toDateString(d)
}

export default function App() {
  const [tab, setTab] = useState<Tab>('record')
  const { entries, getEntry, upsertEntry } = useJournalStore()

  const today = toDateString(new Date())
  const [selectedDate, setSelectedDate] = useState(today)
  const currentEntry = getEntry(selectedDate)

  const [selectedMoods, setSelectedMoods] = useState<Mood[]>(
    currentEntry ? (Array.isArray(currentEntry.mood) ? currentEntry.mood : [currentEntry.mood]) : []
  )
  const [bodyCondition, setBodyCondition] = useState<BodyCondition | undefined>(
    currentEntry?.bodyCondition
  )
  const [memo, setMemo] = useState(currentEntry?.memo ?? '')
  const [justSaved, setJustSaved] = useState(false)

  // Sync form when selectedDate changes
  useEffect(() => {
    const entry = getEntry(selectedDate)
    if (entry) {
      setSelectedMoods(Array.isArray(entry.mood) ? entry.mood : [entry.mood])
      setBodyCondition(entry.bodyCondition)
      setMemo(entry.memo)
    } else {
      setSelectedMoods([])
      setBodyCondition(undefined)
      setMemo('')
    }
  }, [selectedDate, getEntry])

  const handleToggleMood = (mood: Mood) => {
    setSelectedMoods((prev) =>
      prev.includes(mood) ? prev.filter((m) => m !== mood) : [...prev, mood]
    )
  }

  const handleSave = () => {
    if (selectedMoods.length === 0) return
    upsertEntry({ date: selectedDate, mood: selectedMoods, memo, bodyCondition })
    setJustSaved(true)
    setTimeout(() => setJustSaved(false), 2000)
  }

  const handleCalendarDateSelect = (date: string) => {
    setSelectedDate(date)
    setTab('record')
  }

  return (
    <div
      style={{
        minHeight: '100dvh',
        background: '#F5F0EB',
        paddingBottom: '80px',
      }}
    >
      {/* Header */}
      <header
        style={{
          background: '#4A90D9',
          color: '#FFF',
          padding: '16px 20px',
          textAlign: 'center',
        }}
      >
        <h1 style={{ fontSize: '24px', margin: 0, fontWeight: 'bold' }}>
          気分日記
        </h1>
      </header>

      {/* Content */}
      <main style={{ padding: '20px 16px', maxWidth: '480px', margin: '0 auto' }}>
        {tab === 'record' && (
          <div>
            {/* Date selector */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '16px',
                marginBottom: '24px',
              }}
            >
              <button
                onClick={() => setSelectedDate(shiftDate(selectedDate, -1))}
                style={dateNavBtnStyle}
                aria-label="前の日"
              >
                ◀
              </button>
              <span style={{ fontSize: '18px', color: '#666', fontWeight: 'bold' }}>
                {formatDate(selectedDate)}
                {selectedDate === today && ' (今日)'}
              </span>
              <button
                onClick={() => setSelectedDate(shiftDate(selectedDate, 1))}
                style={dateNavBtnStyle}
                aria-label="次の日"
              >
                ▶
              </button>
            </div>

            <MoodSelector selected={selectedMoods} onToggle={handleToggleMood} />
            <BodyConditionSelector selected={bodyCondition} onSelect={setBodyCondition} />
            <MemoInput value={memo} onChange={setMemo} />

            <button
              onClick={handleSave}
              disabled={selectedMoods.length === 0}
              style={{
                display: 'block',
                width: '100%',
                marginTop: '24px',
                padding: '16px',
                fontSize: '22px',
                fontWeight: 'bold',
                color: '#FFF',
                background: selectedMoods.length > 0 ? '#4A90D9' : '#CCC',
                border: 'none',
                borderRadius: '16px',
                cursor: selectedMoods.length > 0 ? 'pointer' : 'default',
                minHeight: '56px',
                boxShadow: selectedMoods.length > 0 ? '0 4px 12px rgba(74,144,217,0.3)' : 'none',
                transition: 'all 0.2s',
              }}
            >
              {justSaved ? '✓ 保存しました！' : '保存する'}
            </button>

            {currentEntry && !justSaved && (
              <p
                style={{
                  textAlign: 'center',
                  fontSize: '16px',
                  color: '#27AE60',
                  marginTop: '12px',
                  fontWeight: 'bold',
                }}
              >
                この日は記録があります（上書き保存できます）
              </p>
            )}
          </div>
        )}

        {tab === 'calendar' && (
          <Calendar entries={entries} onDateSelect={handleCalendarDateSelect} />
        )}
        {tab === 'settings' && <Settings />}
      </main>

      <TabBar activeTab={tab} onChangeTab={setTab} />
    </div>
  )
}

const dateNavBtnStyle: React.CSSProperties = {
  fontSize: '20px',
  background: 'none',
  border: '2px solid #CCC',
  borderRadius: '10px',
  padding: '6px 14px',
  cursor: 'pointer',
  minWidth: '44px',
  minHeight: '44px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
}
