import type { BodyCondition } from '../types'
import { BODY_CONDITION_CONFIG } from '../types'

const conditions: BodyCondition[] = ['excellent', 'good', 'normal', 'poor', 'bad']

interface Props {
  selected: BodyCondition | undefined
  onSelect: (condition: BodyCondition) => void
}

export function BodyConditionSelector({ selected, onSelect }: Props) {
  return (
    <div style={{ textAlign: 'center', marginTop: '24px' }}>
      <h2 style={{ fontSize: '22px', marginBottom: '16px', color: '#333' }}>
        体調は？
      </h2>
      <div
        style={{
          display: 'flex',
          justifyContent: 'center',
          gap: '8px',
          flexWrap: 'wrap',
        }}
      >
        {conditions.map((condition) => {
          const config = BODY_CONDITION_CONFIG[condition]
          const isSelected = selected === condition
          return (
            <button
              key={condition}
              onClick={() => onSelect(condition)}
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '4px',
                padding: '10px 12px',
                fontSize: '36px',
                border: isSelected ? '4px solid #4A90D9' : '4px solid transparent',
                borderRadius: '16px',
                background: isSelected ? '#E8F0FE' : '#FFF',
                boxShadow: isSelected
                  ? '0 4px 12px rgba(74,144,217,0.3)'
                  : '0 2px 8px rgba(0,0,0,0.1)',
                cursor: 'pointer',
                minWidth: '64px',
                minHeight: '64px',
                transition: 'all 0.2s',
              }}
              aria-label={config.label}
            >
              <span>{config.emoji}</span>
              <span style={{ fontSize: '14px', color: '#555', fontWeight: 'bold' }}>
                {config.label}
              </span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
