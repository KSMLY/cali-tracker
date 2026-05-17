# Calisthenics Progress Tracker — Product Specification

> **Status:** Scope locked, pre-development  
> **Last updated:** 2026-05-17  
> **Author:** king ksm

---

## Purpose

A mobile-first PWA (Progressive Web App) for tracking calisthenics skill progression. The app brings someone from unstructured, freestyle training toward more consistent and balanced practice — without being prescriptive or preachy about it. Structure emerges naturally from visibility.

---

## Tech Stack

| Layer | Choice | Reason |
|---|---|---|
| Framework | React + Vite | Industry standard, transferable skills |
| Language | TypeScript | Forces data model discipline, catches bugs early |
| Styling | Tailwind CSS | Fast, consistent, no separate CSS files |
| Charts | Recharts | Built for React, composable |
| Storage (v1) | localStorage (abstracted) | Local-first, no backend cost, swap-ready |
| Hosting | GitHub Pages | Free, integrated with git workflow |
| App delivery | PWA | Installable on Android + iOS, works offline |

---

## Core Concepts

### Skill
A movement the user is working toward (e.g. Planche, Front Lever, Muscle-up). Each skill has a **progression ladder** — an ordered list of stages from beginner to advanced. The user is always at exactly one stage per skill. Multiple skills can be active concurrently.

**Example — Planche ladder:**
`Planche Lean → Tuck Planche → Advanced Tuck → Straddle Planche → Full Planche`

**Built-in skills (v1):**
- Planche
- Front Lever
- Back Lever
- Handstand / HSPU
- Muscle-up (bar + rings)

Ladders are fixed by default but users can override stages or add custom skills.

### Exercise
A specific drill performed during a session. Two types:
- **Reps-based:** sets × reps (e.g. Pull-ups: 3×8)
- **Hold-based:** sets × seconds (e.g. Tuck Planche Hold: 3×10s)

Exercises come from a **searchable built-in library**. Users can also create custom exercises. Exercises can optionally be linked to a skill and a specific stage on that skill's ladder.

### Session
A single workout. Contains:
- Date + optional duration
- List of exercise entries (each with sets/reps or sets/seconds)
- Optional free-text notes
- Optional skill level-up event(s) — marking progression to the next stage

### Skill Progression Event
A milestone moment where the user marks themselves as having moved to the next stage of a skill. Stored separately from session data so it can be highlighted in history and charts.

### Streak
A count of consecutive active training days. A day is "active" if at least one session was logged. The user configures their own **rest day tolerance** (how many consecutive rest days are allowed before the streak breaks). This setting can only be changed once every 7 days to prevent gaming.

---

## Features — v1

### 1. Onboarding (first launch only)
A short 2–3 screen guided flow:
1. Pick which skills you're currently working on
2. Set your current stage on each skill's ladder
3. Land on the dashboard

### 2. Dashboard (home screen)
The first thing the user sees. Contains:
- Active skills grid — each card shows skill name, current stage, and a mini trend indicator
- Current streak + rest day tolerance
- "What should I train today?" suggestion — surfaces skills/muscle groups neglected in the past 7–14 days
- Recent sessions list (last 3–5)

### 3. Log Session
- Search and add exercises from the library (or create custom)
- For each exercise: log sets × reps or sets × seconds
- Add free-text notes
- Optionally mark a skill level-up at the end of the session
- Sessions auto-save as the user logs (no "submit" button that can be forgotten)

### 4. Skill Detail View
For a single skill:
- Full ladder displayed with current stage highlighted
- History of progression events (when each stage was reached)
- Chart: volume or hold time over time for exercises linked to this skill
- Option to override ladder stages

### 5. Exercise History
For a single exercise:
- All logged sets across sessions
- PR (personal record) highlighted
- Chart: performance over time

### 6. Achievements
- **Skill level-up:** A celebratory moment when a new stage is reached — highlighted in the UI, stored in history
- **Personal record:** Flagged automatically when a new max reps or max hold time is logged for an exercise
- Both are visible in a dedicated achievements/history view

### 7. "What Should I Train Today?"
An intelligent suggestion on the dashboard. Logic:
- Looks at sessions from the last 7–14 days
- Identifies skills or muscle groups (push/pull/legs/core) that haven't been trained recently
- Surfaces 2–3 suggestions with a short reason ("You haven't worked Front Lever in 9 days")
- No prescriptive program — just visibility that nudges balance naturally

### 8. Streaks
- Streak counter shown on dashboard
- Configurable rest day tolerance (1–3 days, default: 2)
- Setting locked for 7 days after each change
- Push notification (PWA) when user hasn't logged in X days and streak is at risk

### 9. Customisation
- Dark mode (default)
- Selectable color themes (minimum: 3 themes at launch)
- All theme settings stored in localStorage

### 10. Data Export / Import
- Export all user data as a JSON file
- Import from a previously exported JSON file
- Accessible from settings
- Prompted (not forced) after 30 days if no export has been done

---

## Screens Summary

| Screen | Purpose |
|---|---|
| Onboarding | First-launch setup |
| Dashboard | Home — progress overview + suggestion |
| Log Session | Create/edit a workout session |
| Session History | List of all past sessions |
| Skill Detail | Single skill — ladder, history, charts |
| Exercise Detail | Single exercise — history, PR, chart |
| Achievements | Level-ups and PRs in one place |
| Settings | Themes, streak config, export/import |

---

## Out of Scope — v1

- Pre-built workout programs or plans
- Built-in workout timers / rest timers
- Social features or friend comparisons
- Cloud sync or accounts
- Apple Watch / widgets
- Calorie or nutrition tracking
- Body weight tracking

---

## Nice-to-Have — Post-v1

| Feature | Notes |
|---|---|
| Friend comparisons | Possible via Supabase free tier — no hosting cost |
| Social sharing | Share a progress snapshot or skill level-up |
| Cloud sync | Supabase free tier, data layer already abstracted for this |
| Streak widgets | Android supports PWA widgets; iOS support is limited |

---

## Data Architecture (overview)

All data stored in localStorage under a single versioned key. Structured so the storage layer can be swapped to a remote backend (Supabase) without changing any component logic — components only interact with a `db` service module, never with localStorage directly.

Versioning: stored data includes a `schemaVersion` field. Migrations run on app boot if the version is outdated.

---

## Design Principles

1. **Visibility over prescription.** Show the user their patterns. Let them draw conclusions. Never tell them what they *must* do.
2. **Zero friction logging.** Getting a session logged should take under 30 seconds. No barriers.
3. **Mobile-first.** Every screen designed for one-handed use at the gym. Desktop is a nice-to-have, not the target.
4. **Celebrate milestones.** Level-ups and PRs should feel like a moment, not a checkbox.
5. **Trust the user.** No nannying. The streak system has guardrails but ultimately respects user autonomy.
