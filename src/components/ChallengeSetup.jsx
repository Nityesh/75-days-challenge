import { useState } from 'react'
import { Flame, Plus, X } from 'lucide-react'

function ChallengeSetup({ onStart, suggestions }) {
  const [tasks, setTasks] = useState([])
  const [newTaskName, setNewTaskName] = useState('')
  const [newTaskIcon, setNewTaskIcon] = useState('🎯')
  const [newTaskDesc, setNewTaskDesc] = useState('')
  const [showSuggestions, setShowSuggestions] = useState(false)

  const emojiOptions = [
    '💪', '💧', '📚', '📸', '🥗', '🧘', '📝', '🚿',
    '🏃', '🥦', '💤', '🌅', '🎯', '⚡', '🔥', '💎',
    '🌟', '🏋️', '🚴', '🧠', '❤️', '☀️', '🌙', '✅','🧘‍♀️'
  ]

  const addTask = () => {
    if (!newTaskName.trim()) return

    const task = {
      id: `task-${Date.now()}`,
      name: newTaskName.trim(),
      icon: newTaskIcon,
      description: newTaskDesc.trim() || 'Daily task'
    }

    setTasks([...tasks, task])
    setNewTaskName('')
    setNewTaskDesc('')
    setNewTaskIcon('🎯')
  }

  const removeTask = (taskId) => {
    setTasks(tasks.filter(t => t.id !== taskId))
  }

  const addSuggestion = (suggestion) => {
    const task = {
      id: `task-${Date.now()}`,
      name: suggestion.name,
      icon: suggestion.icon,
      description: suggestion.description
    }
    setTasks([...tasks, task])
    setShowSuggestions(false)
  }

  const canStart = tasks.length >= 1

  return (
    <div className="glass p-8 rounded-2xl max-w-2xl w-full animate-slide-up space-y-6">
      <div className="text-center space-y-3">
        <div className="flex items-center justify-center gap-3 mb-4">
          <Flame className="w-10 h-10 text-yellow-400" />
          <h2 className="text-2xl font-bold">Create Your Challenge</h2>
        </div>
        <p className="text-white/60 text-sm">
          Define your own daily tasks. Add at least 1 task to begin your 75-day journey.
        </p>
      </div>

      {/* Task Input */}
      <div className="space-y-4 p-4 bg-white/5 rounded-xl border border-white/10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <div>
            <label className="text-xs text-white/50 mb-2 block">Task Name</label>
            <input
              type="text"
              value={newTaskName}
              onChange={(e) => setNewTaskName(e.target.value)}
              placeholder="e.g., Morning Run"
              className="w-full bg-white/5 border border-white/20 rounded-lg px-3 py-2 text-white text-sm placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-orange-500/50 focus:border-orange-500"
              onKeyPress={(e) => e.key === 'Enter' && addTask()}
            />
          </div>
          <div>
            <label className="text-xs text-white/50 mb-2 block">Icon</label>
            <div className="relative">
              <select
                value={newTaskIcon}
                onChange={(e) => setNewTaskIcon(e.target.value)}
                className="w-full bg-white/5 border border-white/20 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:ring-2 focus:ring-orange-500/50 focus:border-orange-500 appearance-none"
              >
                {emojiOptions.map(emoji => (
                  <option key={emoji} value={emoji}>{emoji}</option>
                ))}
              </select>
              <span className="absolute right-3 top-1/2 -translate-y-1/2 text-lg">{newTaskIcon}</span>
            </div>
          </div>
          <div>
            <label className="text-xs text-white/50 mb-2 block">Description (optional)</label>
            <input
              type="text"
              value={newTaskDesc}
              onChange={(e) => setNewTaskDesc(e.target.value)}
              placeholder="e.g., 5km run every morning"
              className="w-full bg-white/5 border border-white/20 rounded-lg px-3 py-2 text-white text-sm placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-orange-500/50 focus:border-orange-500"
              onKeyPress={(e) => e.key === 'Enter' && addTask()}
            />
          </div>
        </div>
        <button
          onClick={addTask}
          disabled={!newTaskName.trim()}
          className="w-full py-2 bg-gradient-to-r from-orange-500/20 to-red-500/20 border border-orange-500/30 rounded-lg text-sm text-orange-300 hover:from-orange-500/30 hover:to-red-500/30 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2"
        >
          <Plus className="w-4 h-4" />
          Add Task
        </button>
      </div>

      {/* Task List */}
      {tasks.length > 0 && (
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-white/70">
              Your Tasks ({tasks.length})
            </span>
            {tasks.length < 10 && (
              <button
                type="button"
                onClick={() => setShowSuggestions(!showSuggestions)}
                className="text-xs text-orange-400 hover:text-orange-300"
              >
                {showSuggestions ? 'Hide suggestions' : 'Add from suggestions'}
              </button>
            )}
          </div>

          <div className="space-y-2 max-h-48 overflow-y-auto">
            {tasks.map((task, index) => (
              <div
                key={task.id}
                className="flex items-center gap-3 p-3 bg-white/5 border border-white/10 rounded-lg group hover:bg-white/10 transition-all"
              >
                <span className="text-lg">{task.icon}</span>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium text-white">{task.name}</div>
                  <div className="text-xs text-white/50 truncate">{task.description}</div>
                </div>
                <span className="text-xs text-white/40">#{index + 1}</span>
                <button
                  onClick={() => removeTask(task.id)}
                  className="p-1 rounded hover:bg-red-500/20 text-white/30 hover:text-red-400 transition-all opacity-0 group-hover:opacity-100"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Suggestions */}
      {showSuggestions && (
        <div className="space-y-2 p-4 bg-black/20 rounded-xl border border-white/10 animate-slide-up">
          <h3 className="text-sm font-medium text-white/70">Quick Add</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
            {suggestions.map((s, i) => (
              <button
                key={i}
                onClick={() => addSuggestion(s)}
                className="p-2 text-left bg-white/5 border border-white/10 rounded-lg hover:bg-white/10 hover:border-orange-500/30 transition-all text-xs"
              >
                <div className="flex items-center gap-2 mb-1">
                  <span>{s.icon}</span>
                  <span className="text-white/80">{s.name}</span>
                </div>
                <div className="text-white/40 text-[10px] truncate">{s.description}</div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Start Button */}
      <div className="pt-4 border-t border-white/10">
        <button
          onClick={() => onStart(tasks)}
          disabled={!canStart}
          className="w-full btn-primary flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed text-lg py-4"
        >
          <Flame className="w-5 h-5" />
          Start {tasks.length}-Day Challenge
        </button>
        <p className="text-center text-xs text-white/40 mt-2">
          {tasks.length === 0
            ? 'Add at least 1 task to begin'
            : `${tasks.length} task${tasks.length === 1 ? '' : 's'} • ${tasks.length} day${tasks.length === 1 ? '' : 's'} streak potential`
          }
        </p>
      </div>
    </div>
  )
}

export default ChallengeSetup
