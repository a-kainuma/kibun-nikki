import { useState, useEffect } from 'react'
import {
  loadReminderSettings,
  saveReminderSettings,
  requestNotificationPermission,
  scheduleReminder,
  type ReminderSettings,
} from '../utils/notification'

export function Settings() {
  const [settings, setSettings] = useState<ReminderSettings>(loadReminderSettings)
  const [permissionStatus, setPermissionStatus] = useState<string>(
    'Notification' in window ? Notification.permission : 'unsupported'
  )
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    saveReminderSettings(settings)
    scheduleReminder(settings)
  }, [settings])

  const handleToggle = async () => {
    if (!settings.enabled) {
      const granted = await requestNotificationPermission()
      setPermissionStatus(Notification.permission)
      if (!granted) return
    }
    const next = { ...settings, enabled: !settings.enabled }
    setSettings(next)
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  const handleHourChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSettings({ ...settings, hour: Number(e.target.value) })
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  const handleMinuteChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSettings({ ...settings, minute: Number(e.target.value) })
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  return (
    <div>
      <h2 style={{ fontSize: '22px', fontWeight: 'bold', color: '#333', marginBottom: '24px' }}>
        設定
      </h2>

      {/* Reminder section */}
      <div
        style={{
          background: '#FFF',
          borderRadius: '16px',
          padding: '24px',
          boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
        }}
      >
        <h3 style={{ fontSize: '20px', marginBottom: '16px', color: '#333' }}>
          🔔 リマインダー通知
        </h3>

        {permissionStatus === 'unsupported' && (
          <p style={{ fontSize: '18px', color: '#E74C3C', marginBottom: '16px' }}>
            このブラウザは通知に対応していません
          </p>
        )}

        {permissionStatus === 'denied' && (
          <p style={{ fontSize: '18px', color: '#E74C3C', marginBottom: '16px' }}>
            通知がブロックされています。ブラウザの設定から許可してください。
          </p>
        )}

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: '20px',
          }}
        >
          <span style={{ fontSize: '18px', color: '#333' }}>毎日通知する</span>
          <button
            onClick={handleToggle}
            disabled={permissionStatus === 'unsupported' || permissionStatus === 'denied'}
            style={{
              width: '64px',
              height: '36px',
              borderRadius: '18px',
              border: 'none',
              background: settings.enabled ? '#4A90D9' : '#CCC',
              cursor: 'pointer',
              position: 'relative',
              transition: 'background 0.3s',
            }}
          >
            <div
              style={{
                width: '28px',
                height: '28px',
                borderRadius: '50%',
                background: '#FFF',
                position: 'absolute',
                top: '4px',
                left: settings.enabled ? '32px' : '4px',
                transition: 'left 0.3s',
                boxShadow: '0 2px 4px rgba(0,0,0,0.2)',
              }}
            />
          </button>
        </div>

        {settings.enabled && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
            <span style={{ fontSize: '18px', color: '#333' }}>通知時間：</span>
            <select
              value={settings.hour}
              onChange={handleHourChange}
              style={selectStyle}
            >
              {Array.from({ length: 24 }, (_, i) => (
                <option key={i} value={i}>
                  {String(i).padStart(2, '0')}
                </option>
              ))}
            </select>
            <span style={{ fontSize: '24px', fontWeight: 'bold' }}>:</span>
            <select
              value={settings.minute}
              onChange={handleMinuteChange}
              style={selectStyle}
            >
              {[0, 15, 30, 45].map((m) => (
                <option key={m} value={m}>
                  {String(m).padStart(2, '0')}
                </option>
              ))}
            </select>
          </div>
        )}

        {saved && (
          <p style={{ fontSize: '16px', color: '#27AE60', marginTop: '12px', fontWeight: 'bold' }}>
            ✓ 保存しました
          </p>
        )}
      </div>

      {/* App info */}
      <div
        style={{
          marginTop: '24px',
          background: '#FFF',
          borderRadius: '16px',
          padding: '24px',
          boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
        }}
      >
        <h3 style={{ fontSize: '20px', marginBottom: '12px', color: '#333' }}>
          📱 このアプリについて
        </h3>
        <p style={{ fontSize: '16px', color: '#666', lineHeight: 1.8 }}>
          「気分日記」は毎日の気分を記録するアプリです。
          <br />
          データはこの端末にのみ保存されます。
        </p>
      </div>
    </div>
  )
}

const selectStyle: React.CSSProperties = {
  fontSize: '20px',
  padding: '8px 12px',
  border: '2px solid #CCC',
  borderRadius: '8px',
  minHeight: '48px',
  minWidth: '80px',
}
