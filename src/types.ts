export type Mood = 'happy' | 'neutral' | 'sad' | 'angry' | 'sleepy' | 'fun' | 'tired'

export type BodyCondition = 'excellent' | 'good' | 'normal' | 'poor' | 'bad'

export interface JournalEntry {
  date: string // YYYY-MM-DD
  mood: Mood[]
  memo: string
  bodyCondition?: BodyCondition
}

export const MOOD_CONFIG: Record<Mood, { emoji: string; label: string; color: string }> = {
  happy:   { emoji: '😊', label: '嬉しい', color: '#FFD700' },
  fun:     { emoji: '🎵', label: '楽しい', color: '#FF8C00' },
  neutral: { emoji: '😐', label: '普通',   color: '#87CEEB' },
  sad:     { emoji: '😢', label: '悲しい', color: '#6495ED' },
  angry:   { emoji: '😡', label: '苛立ち', color: '#FF6B6B' },
  sleepy:  { emoji: '😴', label: '眠い',   color: '#DDA0DD' },
  tired:   { emoji: '😮‍💨', label: '疲れた', color: '#A0A0A0' },
}

export const BODY_CONDITION_CONFIG: Record<BodyCondition, { emoji: string; label: string }> = {
  excellent: { emoji: '💪', label: '絶好調' },
  good:      { emoji: '😊', label: '好調' },
  normal:    { emoji: '😐', label: '普通' },
  poor:      { emoji: '😓', label: 'やや不調' },
  bad:       { emoji: '🤒', label: '不調' },
}

export type Tab = 'record' | 'calendar' | 'settings'
