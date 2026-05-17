import type { AppData } from '../types'

const STORAGE_KEY = 'cali-tracker-data'

const DEFAULT_DATA: AppData = {
  schemaVersion: 1,
  skills: [],
  exercises: [],
  sessions: [],
  progressionEvents: [],
  personalRecords: [],
  streakState: {
    currentStreak: 0,
    longestStreak: 0,
    lastActiveDate: '',
  },
  settings: {
    theme: 'dark',
    colorScheme: 'default',
    streakSettings: {
      maxRestDays: 1,
      lastChangedDate: '',
    },
    notificationsEnabled: false,
    onboardingCompleted: false,
  },
}

export function loadData(): AppData {
  const raw = localStorage.getItem(STORAGE_KEY)
  if (!raw) return structuredClone(DEFAULT_DATA)
  return JSON.parse(raw) as AppData
}

export function saveData(data: AppData): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
}
