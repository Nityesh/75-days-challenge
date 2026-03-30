import { Flame, Calendar, Trophy, Target } from 'lucide-react'

function ChallengeStats({ currentDay, streak, longestStreak, completedDays, progress, startDate, totalTasks }) {
  const daysRemaining = 75 - currentDay
  const startDateFormatted = startDate
    ? new Date(startDate).toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric'
      })
    : '-'

  return (
    <div className="glass p-6 rounded-xl space-y-5 animate-fade-in">
      <h2 className="text-lg font-semibold flex items-center gap-2">
        <Target className="w-5 h-5 text-orange-400" />
        Progress
      </h2>

      {/* Day Counter */}
      <div className="text-center space-y-2">
        <div className="text-5xl font-bold bg-gradient-to-r from-orange-400 to-red-500 bg-clip-text text-transparent">
          {currentDay}
        </div>
        <div className="text-sm text-white/60">Days Completed</div>
        <div className="flex items-center justify-center gap-2 text-xs text-white/40">
          <Calendar className="w-3 h-3" />
          <span>Started {startDateFormatted}</span>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="space-y-2">
        <div className="flex justify-between text-sm">
          <span className="text-white/70">75 Day Journey</span>
          <span className="text-orange-400">{currentDay}/75</span>
        </div>
        <div className="h-3 bg-white/10 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-orange-500 via-red-500 to-amber-500 rounded-full transition-all duration-700 ease-out"
            style={{ width: `${(currentDay / 75) * 100}%` }}
          />
        </div>
        <div className="flex justify-between text-xs text-white/40">
          <span>{daysRemaining} remaining</span>
          <span>{Math.round((currentDay / 75) * 100)}%</span>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-3">
        <div className="glass-dark p-3 rounded-lg text-center">
          <Flame className="w-5 h-5 text-orange-400 mx-auto mb-1" />
          <div className="text-2xl font-bold">{streak}</div>
          <div className="text-xs text-white/50">Streak</div>
        </div>

        <div className="glass-dark p-3 rounded-lg text-center">
          <Trophy className="w-5 h-5 text-yellow-400 mx-auto mb-1" />
          <div className="text-2xl font-bold">{longestStreak}</div>
          <div className="text-xs text-white/50">Best Streak</div>
        </div>

        <div className="glass-dark p-3 rounded-lg text-center">
          <div className="w-5 h-5 mx-auto mb-1 text-lg">✅</div>
          <div className="text-2xl font-bold">{completedDays}</div>
          <div className="text-xs text-white/50">Completed</div>
        </div>

        <div className="glass-dark p-3 rounded-lg text-center">
          <div className="w-5 h-5 mx-auto mb-1 text-lg">📋</div>
          <div className="text-2xl font-bold">{totalTasks}</div>
          <div className="text-xs text-white/50">Daily Tasks</div>
        </div>
      </div>

      {/* Completion Rate */}
      <div className="space-y-2">
        <div className="flex justify-between text-sm">
          <span className="text-white/70">Mastery Rate</span>
          <span className="text-green-400">{progress}%</span>
        </div>
        <div className="h-2 bg-white/10 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-green-500 to-emerald-500 rounded-full transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Motivation Quote */}
      {currentDay < 75 && (
        <div className="glass-dark p-3 rounded-lg text-center">
          <p className="text-xs text-white/60 italic">
            &quot;Day {currentDay + 1} is coming. Will you be ready?&quot;
          </p>
        </div>
      )}

      {currentDay === 75 && completedDays === 75 && (
        <div className="glass-dark p-4 rounded-lg text-center animate-pulse">
          <p className="text-sm font-bold text-yellow-400">
            🎉 CONGRATULATIONS! YOU&apos;VE COMPLETED 75 HARD! 🎉
          </p>
        </div>
      )}
    </div>
  )
}

export default ChallengeStats
