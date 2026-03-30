import { useState, useEffect } from 'react'
import { Flame, Calendar, Trophy, RotateCcw, Target, Clock } from 'lucide-react'
import DayView from './components/DayView'
import ChallengeSetup from './components/ChallengeSetup'
import ChallengeStats from './components/ChallengeStats'
import CalendarGrid from './components/CalendarGrid'
import { getTodayKey, calculateStreak } from './utils/dateUtils'

const STORAGE_KEY = '75challenge-data'

const COMMON_TASK_SUGGESTIONS = [
  { name: 'Workout', icon: '💪', description: '45-minute intense exercise' },
  { name: 'Drink Water', icon: '💧', description: 'Drink 1 gallon (3.7L)' },
  { name: 'Read', icon: '📚', description: 'Read 10 pages' },
  { name: 'Progress Photo', icon: '📸', description: 'Take daily progress photo' },
  { name: 'Healthy Diet', icon: '🥗', description: 'No alcohol, no cheat meals' },
  { name: 'Meditate', icon: '🧘', description: '10-minute meditation' },
  { name: 'Journal', icon: '📝', description: 'Write in journal' },
  { name: 'Cold Shower', icon: '🚿', description: '3-5 minute cold shower' },
]

function App() {
  const [challengeData, setChallengeData] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY)
    return saved ? JSON.parse(saved) : {
      startDate: null,
      isActive: false,
      currentDay: 0,
      days: {},
      streak: 0,
      longestStreak: 0,
      completedDays: 0,
      challengeTasks: []
    }
  })

  const [view, setView] = useState('today')
  const [selectedDate, setSelectedDate] = useState(getTodayKey())

  useEffect(() => {
    if (challengeData.startDate) {
      const today = getTodayKey()
      const start = new Date(challengeData.startDate)
      const current = new Date(today)
      const diffDays = Math.floor((current - start) / (1000 * 60 * 60 * 24)) + 1
      const clampedDay = Math.max(1, Math.min(75, diffDays))
      setChallengeData(prev => ({ ...prev, currentDay: clampedDay }))
    }
  }, [challengeData.startDate])

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(challengeData))
  }, [challengeData])

  const startChallenge = (tasks) => {
    const today = getTodayKey()
    setChallengeData({
      startDate: today,
      isActive: true,
      currentDay: 1,
      days: {},
      streak: 0,
      longestStreak: 0,
      completedDays: 0,
      challengeTasks: tasks
    })
    setView('today')
  }

  const resetChallenge = () => {
    if (window.confirm('Are you sure you want to reset the entire challenge? This cannot be undone.')) {
      setChallengeData({
        startDate: null,
        isActive: false,
        currentDay: 0,
        days: {},
        streak: 0,
        longestStreak: 0,
        completedDays: 0,
        challengeTasks: []
      })
      setView('today')
    }
  }

  const toggleTask = (dateKey, taskId) => {
    if (!challengeData.isActive) return

    setChallengeData(prev => {
      const dayData = prev.days[dateKey] || { completed: false, tasks: {} }
      const tasks = { ...dayData.tasks }

      if (tasks[taskId]) {
        delete tasks[taskId]
      } else {
        tasks[taskId] = true
      }

      const completedCount = Object.keys(tasks).length
      const newCompleted = completedCount === prev.challengeTasks.length && completedCount > 0
      const newDayData = { ...dayData, tasks, completed: newCompleted }

      const newDays = { ...prev.days, [dateKey]: newDayData }
      const completedDays = Object.values(newDays).filter(d => d.completed).length
      const streak = calculateStreak(newDays)

      return {
        ...prev,
        days: newDays,
        completedDays,
        streak,
        longestStreak: Math.max(prev.longestStreak, streak)
      }
    })
  }

  const getDayData = (dateKey) => {
    return challengeData.days[dateKey] || { completed: false, tasks: {} }
  }

  const progress = challengeData.isActive
    ? Math.round((challengeData.completedDays / challengeData.currentDay) * 100) || 0
    : 0

  return (
    <div className="min-h-screen p-4 md:p-8">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <header className="text-center space-y-4 animate-fade-in">
          <div className="flex items-center justify-center gap-3 mb-2">
            <Flame className="w-12 h-12 text-orange-500 animate-pulse-slow" />
            <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-orange-500 via-red-500 to-amber-500 bg-clip-text text-transparent">
              75 Days Challenge
            </h1>
          </div>

          {challengeData.isActive && (
            <div className="flex items-center justify-center gap-8 text-sm flex-wrap">
              <div className="glass-dark px-4 py-2 rounded-full flex items-center gap-2">
                <Calendar className="w-4 h-4 text-primary-400" />
                <span>Day {challengeData.currentDay} of 75</span>
              </div>
              <div className="glass-dark px-4 py-2 rounded-full flex items-center gap-2">
                <Flame className="w-4 h-4 text-orange-400" />
                <span>{challengeData.streak} day streak</span>
              </div>
              <div className="glass-dark px-4 py-2 rounded-full flex items-center gap-2">
                <Trophy className="w-4 h-4 text-yellow-400" />
                <span>{challengeData.completedDays} completed</span>
              </div>
            </div>
          )}
        </header>

        {/* Not Started State */}
        {!challengeData.isActive && (
          <div className="flex justify-center animate-fade-in">
            <ChallengeSetup
              onStart={startChallenge}
              suggestions={COMMON_TASK_SUGGESTIONS}
            />
          </div>
        )}

        {/* Active Challenge */}
        {challengeData.isActive && (
          <>
            {/* Navigation Tabs */}
            <div className="flex justify-center gap-2 animate-fade-in">
              <button
                onClick={() => setView('today')}
                className={`px-6 py-3 rounded-xl font-medium transition-all duration-200 flex items-center gap-2
                  ${view === 'today'
                    ? 'bg-gradient-to-r from-orange-500 to-red-500 text-white shadow-lg'
                    : 'glass-dark text-white/60 hover:text-white'
                  }`}
              >
                <Clock className="w-4 h-4" />
                Today (Day {challengeData.currentDay})
              </button>
              <button
                onClick={() => setView('calendar')}
                className={`px-6 py-3 rounded-xl font-medium transition-all duration-200 flex items-center gap-2
                  ${view === 'calendar'
                    ? 'bg-gradient-to-r from-orange-500 to-red-500 text-white shadow-lg'
                    : 'glass-dark text-white/60 hover:text-white'
                  }`}
              >
                <Calendar className="w-4 h-4" />
                Calendar
              </button>
              <button
                onClick={resetChallenge}
                className="px-6 py-3 rounded-xl font-medium transition-all duration-200 flex items-center gap-2 glass-dark text-red-400 hover:text-red-300"
              >
                <RotateCcw className="w-4 h-4" />
                Reset
              </button>
            </div>

            {/* Main Content */}
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 animate-slide-up">
              {/* Left Panel - Stats */}
              <div className="lg:col-span-1 space-y-6">
                <ChallengeStats
                  currentDay={challengeData.currentDay}
                  streak={challengeData.streak}
                  longestStreak={challengeData.longestStreak}
                  completedDays={challengeData.completedDays}
                  progress={progress}
                  startDate={challengeData.startDate}
                  totalTasks={challengeData.challengeTasks.length}
                />

                {/* Task List Preview */}
                <div className="glass p-5 rounded-xl space-y-3">
                  <h3 className="text-sm font-semibold text-primary-300 flex items-center gap-2">
                    <Target className="w-4 h-4" />
                    Your Daily Tasks
                  </h3>
                  <div className="space-y-2">
                    {challengeData.challengeTasks.map(task => (
                      <div key={task.id} className="flex items-center gap-3 text-xs">
                        <span className="text-lg">{task.icon}</span>
                        <span className="text-white/70">{task.name}</span>
                      </div>
                    ))}
                  </div>
                  <p className="text-xs text-white/50 pt-2 border-t border-white/10">
                    Complete all {challengeData.challengeTasks.length} tasks each day to mark the day successful
                  </p>
                </div>

                {/* Rules Card */}
                <div className="glass p-5 rounded-xl space-y-3">
                  <h3 className="text-sm font-semibold text-primary-300 flex items-center gap-2">
                    <Flame className="w-4 h-4" />
                    Rules
                  </h3>
                  <ul className="text-xs text-white/60 space-y-2">
                    <li>• Complete ALL {challengeData.challengeTasks.length} tasks daily</li>
                    <li>• Missed day = restart from Day 1</li>
                    <li>• Stay consistent for 75 days</li>
                    <li>• Track progress daily</li>
                  </ul>
                </div>
              </div>

              {/* Right Panel - Day/Calendar View */}
              <div className="lg:col-span-3 space-y-4">
                {view === 'today' ? (
                  <DayView
                    dateKey={selectedDate}
                    dayNumber={challengeData.currentDay}
                    dayData={getDayData(selectedDate)}
                    tasks={challengeData.challengeTasks}
                    onToggleTask={toggleTask}
                  />
                ) : (
                  <CalendarGrid
                    startDate={challengeData.startDate}
                    currentDay={challengeData.currentDay}
                    days={challengeData.days}
                    onSelectDay={(dateKey) => {
                      setSelectedDate(dateKey)
                      setView('today')
                    }}
                  />
                )}
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  )
}

export default App
