import type { Tab } from '../types'

interface Props {
  activeTab: Tab
  onChangeTab: (tab: Tab) => void
}

const tabs: { id: Tab; label: string; icon: string }[] = [
  { id: 'record', label: '記録', icon: '📝' },
  { id: 'calendar', label: 'カレンダー', icon: '📅' },
  { id: 'settings', label: '設定', icon: '⚙️' },
]

export function TabBar({ activeTab, onChangeTab }: Props) {
  return (
    <nav
      style={{
        position: 'fixed',
        bottom: 0,
        left: 0,
        right: 0,
        display: 'flex',
        background: '#FFF',
        borderTop: '2px solid #E0E0E0',
        zIndex: 100,
        paddingBottom: 'env(safe-area-inset-bottom)',
      }}
    >
      {tabs.map((tab) => {
        const isActive = activeTab === tab.id
        return (
          <button
            key={tab.id}
            onClick={() => onChangeTab(tab.id)}
            style={{
              flex: 1,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '2px',
              padding: '10px 0',
              border: 'none',
              background: 'none',
              cursor: 'pointer',
              color: isActive ? '#4A90D9' : '#888',
              fontWeight: isActive ? 'bold' : 'normal',
              fontSize: '14px',
              minHeight: '56px',
            }}
            aria-label={tab.label}
          >
            <span style={{ fontSize: '24px' }}>{tab.icon}</span>
            <span style={{ fontSize: '14px' }}>{tab.label}</span>
          </button>
        )
      })}
    </nav>
  )
}
