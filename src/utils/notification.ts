const REMINDER_KEY = 'mood-journal-reminder'

export interface ReminderSettings {
  enabled: boolean
  hour: number
  minute: number
}

export function loadReminderSettings(): ReminderSettings {
  try {
    const raw = localStorage.getItem(REMINDER_KEY)
    return raw ? JSON.parse(raw) : { enabled: false, hour: 20, minute: 0 }
  } catch {
    return { enabled: false, hour: 20, minute: 0 }
  }
}

export function saveReminderSettings(settings: ReminderSettings) {
  localStorage.setItem(REMINDER_KEY, JSON.stringify(settings))
}

export async function requestNotificationPermission(): Promise<boolean> {
  if (!('Notification' in window)) return false
  if (Notification.permission === 'granted') return true
  const result = await Notification.requestPermission()
  return result === 'granted'
}

export function scheduleReminder(settings: ReminderSettings) {
  // Clear any existing interval
  const existingId = localStorage.getItem('mood-journal-timer-id')
  if (existingId) {
    clearInterval(Number(existingId))
  }

  if (!settings.enabled) return

  // Check every minute if it's time to notify
  const id = setInterval(() => {
    const now = new Date()
    if (now.getHours() === settings.hour && now.getMinutes() === settings.minute) {
      if (Notification.permission === 'granted') {
        new Notification('きぶんにっき', {
          body: '今日の気分を記録しましょう 📝',
          icon: '/icons/icon-192.png',
        })
      }
    }
  }, 60000) // Check every minute

  localStorage.setItem('mood-journal-timer-id', String(id))
}
