# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

**75 Days Challenge Tracker** - A fully customizable habit tracking webapp. Users define their own daily tasks, then track completion across 75 consecutive days with streak management, calendar view, and comprehensive statistics.

**Tech Stack:**
- React 18 + Vite (fast build tool)
- Tailwind CSS (utility-first styling)
- LocalStorage API (data persistence)
- Lucide React (icons)

## Development Commands

### Install dependencies
```bash
npm install
```

### Start development server
```bash
npm run dev
```
Opens at `http://localhost:5173`

### Build for production
```bash
npm run build
```
Output to `dist/` directory.

### Preview production build
```bash
npm run preview
```

### Lint code
```bash
npm run lint
```

## Architecture Overview

### Component Structure
```
src/
├── App.jsx                      # Main container, challenge state, 75-day logic
├── components/
│   ├── ChallengeSetup.jsx      # Task builder & challenge start
│   ├── ChallengeStats.jsx      # Stats panel: day counter, streak, progress
│   ├── DayView.jsx              # Today's tasks (user-defined)
│   └── CalendarGrid.jsx         # 75-day calendar overview
├── utils/
│   └── dateUtils.js             # Date parsing, streak calculation, formatting
├── main.jsx                     # React entry point
└── index.css                    # Global styles, glassmorphism, orange/red theme
```

### State Management
- **Challenge Data** stored in `App.jsx` with `useState`:
  ```javascript
  {
    startDate: '2024-01-15',
    isActive: boolean,
    currentDay: 1-75,
    days: { '2024-01-15': { completed: true, tasks: { 'task-1': true, ... } } },
    streak: number,
    longestStreak: number,
    completedDays: number,
    challengeTasks: [
      { id: 'task-1', name: 'Workout', icon: '💪', description: '45-min exercise' }
    ]
  }
  ```
- Persisted to localStorage under key `75challenge-data`

### Data Model
**challengeTasks** (user-defined array):
- `id`: unique string (timestamp-based)
- `name`: task name (e.g., "Morning Workout")
- `icon`: emoji string (e.g., "💪")
- `description`: detailed description (optional)

**Day Completion Logic**:
- Day marked complete when ALL `challengeTasks` are checked
- No distinction between "required" and "custom" - all tasks must be completed
- Streak = consecutive completed days ending at yesterday or today
- Restart from Day 1 if any day is missed (enforced by streak tracking)

### Key Patterns
- **Date-based keys**: `YYYY-MM-DD` format for day tracking
- **Task toggling**: Boolean completion tracked per day in `days[dateKey].tasks[taskId]`
- **Automatic day progression**: `useEffect` calculates `currentDay` from `startDate` (max 75)
- **Streak calculation**: `calculateStreak()` in `utils/dateUtils.js` - counts consecutive completed days backward from today
- **Calendar view**: 75-day grid with completion badges
- **Reset protection**: `window.confirm` before reset
- **Task creation**: Users define all tasks at challenge start via `ChallengeSetup`

### Styling (Challenge Theme)
- **Color scheme**: Orange/red/amber gradient (`from-orange-500 to-red-600`)
- **Background**: `from-orange-900 via-red-900 to-amber-900`
- **Glassmorphism**: Frosted glass effect with 10-20% opacity
- **Status colors**:
  - Green: Task completed / Day complete
  - Orange: Today / In progress
  - Purple: Custom tasks

### Data Flow
1. User starts challenge → `startChallenge()` sets `startDate` to today
2. `currentDay` auto-calculated from `startDate` + elapsed days
3. User toggles tasks → `toggleTask(dateKey, taskId)` updates day data
4. Completion recalculated when all tasks checked (count = challengeTasks.length)
5. Streak recalculated on every toggle
6. All changes persisted to localStorage automatically

### Important Files
- `tailwind.config.js` - Orange/red challenge theme, custom animations
- `utils/dateUtils.js` - Date helpers (`getTodayKey()`, `calculateStreak()`)
- `App.jsx` - Main challenge logic and view routing
- `vite.config.js` - Vite configuration

## Custom Task System

**All tasks are user-defined** at challenge start via `ChallengeSetup.jsx`:
- Add 1-75 tasks (minimum 1)
- Choose from 24 emoji icons
- Include optional description
- Quick-add from 8 common suggestions
- No "required" vs "custom" distinction - all must be completed

### Modifying Suggestions

**Add more emoji icons** in `ChallengeSetup.jsx`:
```javascript
const emojiOptions = ['💪', '💧', '📚', '🚿', '🧘', '🌟', ...]
```

**Change default suggestions** in `App.jsx`:
```javascript
const COMMON_TASK_SUGGESTIONS = [
  { name: 'Yoga', icon: '🧘', description: '30-minute session' },
  ...
]
```

**Adjust minimum tasks** in `ChallengeSetup.jsx`:
```javascript
const canStart = tasks.length >= 1 // Change minimum here
```

### Testing Locally
1. Run `npm run dev`
2. **Setup**: Add tasks (use suggestions or create custom ones)
3. **Start**: Click "Start X-Day Challenge"
4. **Track**: Click tasks to toggle completion
5. **Verify**: Check localStorage DevTools → `75challenge-data`
6. **Refresh**: Data persists across reloads
7. **Calendar**: Switch to Calendar tab to see 75-day grid
8. **Reset**: Use Reset button to start over (with confirmation)

## Production Build
```bash
npm run build    # Creates static files in dist/
npm run preview  # Preview locally
```
Deploy `dist/` to any static host (Vercel, Netlify, GitHub Pages).
