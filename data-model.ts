// ============================================================
// CALISTHENICS TRACKER — Data Model
// src/types/index.ts
// ============================================================
// This file is the single source of truth for all data shapes.
// If a piece of data exists in the app, it's defined here.
// ============================================================

// ------------------------------------------------------------
// SKILLS & PROGRESSION
// ------------------------------------------------------------

/** One step on a skill's progression ladder */
export type SkillStage = {
  id: string              // e.g. "tuck-planche"
  label: string           // e.g. "Tuck Planche"
  description?: string    // short cue e.g. "Hips above shoulders, knees tucked"
  order: number           // 0 = beginner end, ascending
}

/** A skill the user is working toward (e.g. Planche, Front Lever) */
export type Skill = {
  id: string              // e.g. "planche"
  name: string            // e.g. "Planche"
  category: SkillCategory
  stages: SkillStage[]    // ordered progression ladder
  isBuiltIn: boolean      // false = user-created custom skill
  isActive: boolean       // true = currently working on it, shows on dashboard
}

export type SkillCategory =
  | 'push'
  | 'pull'
  | 'core'
  | 'legs'
  | 'full-body'

/** A milestone event — user marked themselves as reaching a new stage */
export type ProgressionEvent = {
  id: string
  skillId: string
  stageId: string         // the stage they reached
  date: string            // ISO date string e.g. "2026-05-17"
  sessionId?: string      // optional — linked to the session where it happened
  note?: string           // e.g. "Finally got the balance down"
}

// ------------------------------------------------------------
// EXERCISES
// ------------------------------------------------------------

/** Whether an exercise is measured in reps or time (holds) */
export type ExerciseType = 'reps' | 'hold'

/** An exercise in the library (built-in or custom) */
export type Exercise = {
  id: string
  name: string            // e.g. "Tuck Planche Hold"
  type: ExerciseType
  category: SkillCategory
  linkedSkillId?: string  // optional — links this exercise to a skill
  linkedStageId?: string  // optional — links to a specific stage on that skill's ladder
  isBuiltIn: boolean      // false = user-created
  notes?: string          // form cues, tips
}

// ------------------------------------------------------------
// SESSIONS & LOGGING
// ------------------------------------------------------------

/** One set within an exercise entry */
export type Set = {
  reps?: number           // used when exercise.type === 'reps'
  seconds?: number        // used when exercise.type === 'hold'
  completed: boolean      // user can mark a set as failed/skipped
}

/** One exercise entry within a session */
export type ExerciseEntry = {
  id: string
  exerciseId: string      // references Exercise.id
  sets: Set[]
  note?: string           // per-exercise note e.g. "felt shaky on last set"
}

/** A single workout session */
export type Session = {
  id: string
  date: string            // ISO date string e.g. "2026-05-17"
  entries: ExerciseEntry[]
  note?: string           // overall session note
  durationMinutes?: number // optional — how long the session took
  progressionEvents: string[] // IDs of ProgressionEvents that happened this session
}

// ------------------------------------------------------------
// PERSONAL RECORDS
// ------------------------------------------------------------

/** A personal record for a specific exercise */
export type PersonalRecord = {
  exerciseId: string
  best: number            // reps or seconds depending on exercise type
  sessionId: string       // session where it was achieved
  date: string
}

// ------------------------------------------------------------
// STREAKS
// ------------------------------------------------------------

export type StreakSettings = {
  maxRestDays: number           // how many consecutive rest days allowed (1–3)
  lastChangedDate: string       // ISO date — setting is locked for 7 days after change
}

export type StreakState = {
  currentStreak: number         // consecutive active days
  longestStreak: number
  lastActiveDate: string        // ISO date of last logged session
}

// ------------------------------------------------------------
// USER SETTINGS
// ------------------------------------------------------------

export type Theme = 'dark' | 'light'

export type ColorScheme =
  | 'default'
  | 'ocean'
  | 'forest'

export type UserSettings = {
  theme: Theme
  colorScheme: ColorScheme
  streakSettings: StreakSettings
  notificationsEnabled: boolean
  lastExportDate?: string       // ISO date — used to prompt backup reminder
  onboardingCompleted: boolean
}

// ------------------------------------------------------------
// ROOT DATA STRUCTURE
// ------------------------------------------------------------
// Everything stored in localStorage lives under one key,
// shaped like this. The schemaVersion enables future migrations.

export type AppData = {
  schemaVersion: number         // increment when data shape changes
  skills: Skill[]               // all skills (built-in + custom), active and inactive
  exercises: Exercise[]         // all exercises (built-in + custom)
  sessions: Session[]           // all logged sessions, ordered by date desc
  progressionEvents: ProgressionEvent[]
  personalRecords: PersonalRecord[]
  streakState: StreakState
  settings: UserSettings
}
