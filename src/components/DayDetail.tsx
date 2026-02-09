import type { JournalEntry } from '../types'
import { MOOD_CONFIG, BODY_CONDITION_CONFIG } from '../types'

interface Props {
  entry: JournalEntry
  onClose: () => void
}

export function DayDetail({ entry, onClose }: Props) {
  const dateObj = new Date(entry.date + 'T00:00:00')
  const dateStr = `${dateObj.getFullYear()}年${dateObj.getMonth() + 1}月${dateObj.getDate()}日`

  const moods = Array.isArray(entry.mood) ? entry.mood : [entry.mood]

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(0,0,0,0.4)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 200,
        padding: '16px',
      }}
      onClick={onClose}
    >
      <div
        style={{
          background: '#FFF',
          borderRadius: '20px',
          padding: '32px 24px',
          maxWidth: '360px',
          width: '100%',
          textAlign: 'center',
          boxShadow: '0 8px 32px rgba(0,0,0,0.2)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <p style={{ fontSize: '18px', color: '#666', marginBottom: '8px' }}>{dateStr}</p>

        {/* Mood emojis */}
        <div style={{ fontSize: '64px', margin: '16px 0', display: 'flex', justifyContent: 'center', gap: '8px', flexWrap: 'wrap' }}>
          {moods.map((m) => (
            <span key={m}>{MOOD_CONFIG[m].emoji}</span>
          ))}
        </div>
        <p style={{ fontSize: '22px', fontWeight: 'bold', color: '#333', marginBottom: '16px' }}>
          {moods.map((m) => MOOD_CONFIG[m].label).join('・')}
        </p>

        {/* Body condition */}
        {entry.bodyCondition && (
          <p style={{ fontSize: '18px', color: '#555', marginBottom: '16px' }}>
            体調：{BODY_CONDITION_CONFIG[entry.bodyCondition].emoji} {BODY_CONDITION_CONFIG[entry.bodyCondition].label}
          </p>
        )}

        {entry.memo && (
          <div
            style={{
              background: '#F5F0EB',
              borderRadius: '12px',
              padding: '16px',
              fontSize: '18px',
              color: '#444',
              lineHeight: 1.6,
              textAlign: 'left',
              whiteSpace: 'pre-wrap',
              wordBreak: 'break-word',
            }}
          >
            {entry.memo}
          </div>
        )}
        <button
          onClick={onClose}
          style={{
            marginTop: '24px',
            padding: '12px 48px',
            fontSize: '18px',
            fontWeight: 'bold',
            background: '#4A90D9',
            color: '#FFF',
            border: 'none',
            borderRadius: '12px',
            cursor: 'pointer',
            minHeight: '48px',
          }}
        >
          閉じる
        </button>
      </div>
    </div>
  )
}
