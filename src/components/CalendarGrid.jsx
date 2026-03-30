import { getTodayKey, formatDateDisplay } from '../utils/dateUtils'
import { Check, X, Calendar } from 'lucide-react'

function CalendarGrid({ startDate, currentDay, days, onSelectDay }) {
  const today = getTodayKey()
  const grid = []

  for (let day = 1; day <= 75; day++) {
    const date = new Date(startDate)
    date.setDate(date.getDate() + day - 1)
    const dateKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`
    const dayData = days[dateKey]
    const isCompleted = dayData?.completed
    const isToday = dateKey === today
    const isFuture = day > currentDay

    grid.push({
      dayNum: day,
      dateKey,
      isCompleted,
      isToday,
      isFuture,
      dateObj: date
    })
  }

  return (
    <div className="space-y-4 animate-fade-in">
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-3">
        {grid.map(({ dayNum, dateKey, isCompleted, isToday, isFuture }) => (
          <button
            key={dateKey}
            onClick={() => !isFuture && onSelectDay(dateKey)}
            disabled={isFuture}
            className={`relative p-4 rounded-xl transition-all duration-200 border
              ${isFuture
                ? 'bg-white/5 border-white/5 cursor-not-allowed opacity-40'
                : isCompleted
                ? 'bg-green-500/20 border-green-500/50 hover:bg-green-500/30 hover:scale-105'
                : isToday
                ? 'bg-orange-500/20 border-orange-500/50 hover:bg-orange-500/30 hover:scale-105'
                : 'glass-dark hover:bg-white/15 hover:scale-105'
              }`}
          >
            <div className="text-center space-y-2">
              <div className="text-xs text-white/40">Day</div>
              <div className={`text-xl font-bold ${isToday ? 'text-orange-400' : ''}`}>
                {dayNum}
              </div>
              <div className="text-xs text-white/40">
                {formatDateDisplay(dateKey).split(' ').slice(0, 2).join(' ')}
              </div>
              <div className={`w-8 h-8 mx-auto rounded-full flex items-center justify-center
                ${isCompleted
                  ? 'bg-green-500 text-white'
                  : isToday
                  ? 'bg-orange-500/50 text-orange-300'
                  : 'bg-white/10 text-white/50'
                }`}
              >
                {isCompleted ? (
                  <Check className="w-4 h-4" />
                ) : isToday ? (
                  <Calendar className="w-4 h-4" />
                ) : (
                  <X className="w-4 h-4" />
                )}
              </div>
            </div>

            {isToday && (
              <div className="absolute inset-0 ring-2 ring-orange-400/50 rounded-xl animate-pulse" />
            )}
          </button>
        ))}
      </div>

      {/* Legend */}
      <div className="flex flex-wrap justify-center gap-4 text-xs text-white/50">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded-full bg-green-500/30 border border-green-500/50 flex items-center justify-center">
            <Check className="w-3 h-3 text-green-400" />
          </div>
          <span>Completed</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded-full bg-orange-500/30 border border-orange-500/50 flex items-center justify-center">
            <Calendar className="w-3 h-3 text-orange-400" />
          </div>
          <span>Today</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded-full bg-white/10 border border-white/20 flex items-center justify-center">
            <X className="w-3 h-3 text-white/50" />
          </div>
          <span>Upcoming</span>
        </div>
      </div>
    </div>
  )
}

export default CalendarGrid
