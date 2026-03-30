import { Check, Circle } from 'lucide-react'
import { formatDateDisplay } from '../utils/dateUtils'

function DayView({ dateKey, dayNumber, dayData, tasks, onToggleTask }) {
  const allCompleted = tasks.length > 0 && tasks.every(t => dayData.tasks?.[t.id])
  const completedCount = tasks.filter(t => dayData.tasks?.[t.id]).length

  const formatDate = () => formatDateDisplay(dateKey)

  return (
    <div className="space-y-4">
      {/* Day Header */}
      <div className={`glass p-6 rounded-xl text-center space-y-3 animate-fade-in ${allCompleted ? 'ring-2 ring-green-500/50' : ''}`}>
        <div className="flex items-center justify-center gap-3">
          {allCompleted ? (
            <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center">
              <Check className="w-8 h-8 text-green-400" />
            </div>
          ) : (
            <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center">
              <span className="text-3xl">{tasks[0]?.icon || '🎯'}</span>
            </div>
          )}
          <div className="text-left">
            <h2 className="text-2xl font-bold flex items-center gap-2">
              Day {dayNumber}
            </h2>
            <p className="text-sm text-white/50">{formatDate()}</p>
            {allCompleted ? (
              <p className="text-green-400 text-sm font-medium mt-1">✓ All tasks complete!</p>
            ) : (
              <p className="text-orange-400 text-sm font-medium mt-1">
                {completedCount} of {tasks.length} completed
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Tasks */}
      <div className="glass p-6 rounded-xl space-y-4 animate-slide-up">
        <h3 className="text-lg font-semibold flex items-center gap-2">
          <span className="text-xl">{tasks[0]?.icon || '🎯'}</span>
          Daily Tasks
          <span className="text-sm font-normal text-white/40">({tasks.length} required)</span>
        </h3>

        <div className="grid grid-cols-1 gap-3">
          {tasks.map(task => {
            const isCompleted = dayData.tasks?.[task.id]

            return (
              <button
                key={task.id}
                onClick={() => onToggleTask(dateKey, task.id)}
                className={`w-full p-4 rounded-xl text-left transition-all duration-200 flex items-center gap-4
                  ${isCompleted
                    ? 'bg-green-500/20 border-2 border-green-500/50 hover:bg-green-500/30'
                    : 'bg-white/5 border-2 border-white/10 hover:bg-white/10 hover:border-white/20'
                  }`}
              >
                <div className={`flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center text-2xl
                  ${isCompleted ? 'bg-green-500/30' : 'bg-white/10'}`}
                >
                  {task.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-medium">{task.name}</span>
                    {isCompleted && <Check className="w-4 h-4 text-green-400" />}
                  </div>
                  <p className="text-xs text-white/50">{task.description}</p>
                </div>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center border-2
                  ${isCompleted
                    ? 'bg-green-500 border-green-500 text-white'
                    : 'border-white/20 text-white/30'
                  }`}
                >
                  {isCompleted ? (
                    <Check className="w-4 h-4" />
                  ) : (
                    <Circle className="w-4 h-4" />
                  )}
                </div>
              </button>
            )
          })}
        </div>

        <div className="pt-3 border-t border-white/10 text-center">
          <p className="text-sm">
            {allCompleted ? (
              <span className="text-green-400 font-medium">✓ All tasks complete! Day mastered.</span>
            ) : (
              <span className="text-white/50">
                Complete all {tasks.length} tasks to finish Day {dayNumber}
              </span>
            )}
          </p>
        </div>
      </div>

      {/* Day Completion Status */}
      <div className={`glass p-6 rounded-xl text-center animate-fade-in ${allCompleted ? 'bg-green-500/10' : 'bg-orange-500/10'}`}>
        {allCompleted ? (
          <div className="space-y-2">
            <div className="text-2xl font-bold text-green-400">Day Complete!</div>
            <p className="text-sm text-white/60">
              You&apos;ve earned this day. Tomorrow, do it again.
            </p>
          </div>
        ) : (
          <div className="space-y-2">
            <div className="text-lg font-semibold text-orange-400">Day Not Yet Complete</div>
            <p className="text-sm text-white/60">
              Finish all tasks above to complete Day {dayNumber}
            </p>
          </div>
        )}
      </div>
    </div>
  )
}

export default DayView
