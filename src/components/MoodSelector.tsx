import type { Mood } from '../types'
import { MOOD_CONFIG } from '../types'

const moods: Mood[] = ['happy', 'fun', 'neutral', 'sad', 'angry', 'sleepy', 'tired']

interface Props {
  selected: Mood[]
  onToggle: (mood: Mood) => void
}

export function MoodSelector({ selected, onToggle }: Props) {
  return (
    <div style={{ textAlign: 'center' }}>
      <h2 style={{ fontSize: '22px', marginBottom: '16px', color: '#333' }}>
        気分は？（複数選択可）
      </h2>
      <div
        style={{
          display: 'flex',
          justifyContent: 'center',
          gap: '12px',
          flexWrap: 'wrap',
        }}
      >
        {moods.map((mood) => {
          const config = MOOD_CONFIG[mood]
          const isSelected = selected.includes(mood)
          return (
            <button
              key={mood}
              onClick={() => onToggle(mood)}
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '4px',
                padding: '12px 16px',
                fontSize: '48px',
                border: isSelected ? '4px solid #4A90D9' : '4px solid transparent',
                borderRadius: '16px',
                background: isSelected ? '#E8F0FE' : '#FFF',
                boxShadow: isSelected
                  ? '0 4px 12px rgba(74,144,217,0.3)'
                  : '0 2px 8px rgba(0,0,0,0.1)',
                cursor: 'pointer',
                minWidth: '80px',
                minHeight: '80px',
                transition: 'all 0.2s',
              }}
              aria-label={config.label}
            >
              <span>{config.emoji}</span>
              <span style={{ fontSize: '16px', color: '#555', fontWeight: 'bold' }}>
                {config.label}
              </span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
