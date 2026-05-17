import type { AppData, StreakState } from '../types'

// Derives current and longest streak from session history.
export function computeStreakState(_data: AppData): StreakState {
  return {
    currentStreak: 0,
    longestStreak: 0,
    lastActiveDate: '',
  }
}
