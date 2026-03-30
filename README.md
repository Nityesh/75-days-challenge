# 75 Days Challenge Tracker

A fully customizable habit tracking webapp. Define your own daily tasks, then track completion across 75 consecutive days. Built with React, Vite, and Tailwind CSS.

![Challenge Status](https://img.shields.io/badge/Status-Production%20Ready-green)
![React](https://img.shields.io/badge/React-18-blue)
![Vite](https://img.shields.io/badge/Vite-4-646cff)

## ✨ Features

- **Fully Customizable Tasks**: Define your own daily habits (1-75 tasks)
- **Flexible Challenge**: Choose any tasks that matter to you
- **Streak Tracking**: Automatic consecutive day calculation
- **Calendar View**: 75-day overview grid
- **Real-time Progress**: Current day, completion rate, days remaining
- **Local Persistence**: Auto-saves to browser localStorage
- **Modern UI**: Orange/red gradient theme with glassmorphism
- **Responsive**: Mobile-friendly design
- **Quick Suggestions**: 8 pre-built common tasks to get started fast
- **Reset Capability**: Start over with confirmation
- **Visual Feedback**: Color-coded task and day completion

## 🚀 Quick Start

### Installation
```bash
npm install
```

### Development
```bash
npm run dev
```
Open [http://localhost:5173](http://localhost:5173)

### Production
```bash
npm run build
npm run preview
```

## 🎯 How It Works

1. **Define Your Tasks**: Add 1-75 daily tasks with custom names and emoji icons
2. **Quick Start**: Use suggested tasks or create your own from scratch
3. **Track Daily**: Click tasks to mark them complete/incomplete
4. **Monitor Progress**: View calendar, stats, and streak count
5. **Stay Consistent**: Miss any task = restart from Day 1

⚠️ **Important**: ALL tasks must be completed each day for the day to count. Missing any task breaks your streak.

## 📊 How It Works

1. Click **"Create Your Challenge"** to start
2. Add your daily tasks (minimum 1)
3. Start the challenge from Day 1
4. Complete all tasks each day to maintain your streak
5. Track your progress in the calendar and stats

### Day Completion
- A day is **complete** when ALL your defined tasks are checked
- The number of tasks is flexible (you choose at the start)
- Streak increases for each consecutive completed day
- Missing any task breaks the streak → restart from Day 1

## 🗂️ Project Structure

```
75-days-challenge/
├── src/
│   ├── App.jsx                  # Main app with challenge state
│   ├── components/
│   │   ├── ChallengeSetup.jsx    # Task builder & start form
│   │   ├── ChallengeStats.jsx   # Statistics panel
│   │   ├── DayView.jsx          # Daily tasks view
│   │   └── CalendarGrid.jsx     # 75-day calendar
│   ├── utils/
│   │   └── dateUtils.js         # Date & streak utilities
│   ├── main.jsx                 # React entry
│   └── index.css                # Global styles
├── tailwind.config.js           # Theme config
├── vite.config.js               # Build config
├── package.json
└── README.md
```

## 🎯 Key Components

### App.jsx
- State management for entire challenge
- Logic for task toggling, streak calculation, day progression
- View switching (Today vs Calendar)
- Custom task management

### DayView.jsx
- Displays all tasks for selected day
- Toggle completion with click
- Shows completion status
- Visual feedback for completed tasks

### CalendarGrid.jsx
- 75-day overview grid
- Completion badges (green checkmarks)
- Today highlight
- Future days grayed out
- Click completed days to view details

### ChallengeStats.jsx
- Current day counter (1-75)
- Current streak & best streak
- Days completed
- Progress percentage
- Days remaining

### ChallengeForm.jsx
- Challenge introduction
- Rule checklist
- Agreement checkbox
- Start button

## 🔧 Customization

### Add New Task Type
Edit `DEFAULT_CHALLENGE_TASKS` in `App.jsx`:
```javascript
{
  id: 'meditation',
  name: 'Meditation',
  icon: '🧘',
  description: '10-minute meditation session'
}
```

### Change Theme Colors
Edit `tailwind.config.js`:
```javascript
colors: {
  challenge: {
    // Orange/red/amber palette
    500: '#f97316', // Primary
  }
}
```

### Modify App Background
Edit `src/index.css` body gradient:
```css
body {
  @apply bg-gradient-to-br from-orange-900 via-red-900 to-amber-900;
}
```

## 🧪 Testing

1. Start dev server: `npm run dev`
2. Open browser to http://localhost:5173
3. Start a challenge
4. Click tasks to mark complete/incomplete
5. Refresh page → data persists in localStorage
6. Check localStorage DevTools → key `75challenge-data`

## 📱 Browser Support

Modern browsers with ES2015+:
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## 📄 License

MIT

## 🙏 Credits

Built for the 75 Hard community. Inspired by Andy Frisella's mental toughness program.

---

**Ready to begin?** Start your 75-day transformation today! 🏆🔥
