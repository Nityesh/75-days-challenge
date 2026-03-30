export function getTodayKey() {
  const d = new Date()
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

export function parseDateKey(dateKey) {
  const [year, month, day] = dateKey.split('-').map(Number)
  return new Date(year, month - 1, day)
}

export function formatDateDisplay(dateKey) {
  const date = parseDateKey(dateKey)
  return date.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric'
  })
}

export function calculateStreak(days) {
  const sortedDays = Object.keys(days)
    .map(key => new Date(key))
    .sort((a, b) => b - a)

  if (sortedDays.length === 0) return 0

  const today = new Date()
  today.setHours(0, 0, 0, 0)

  const yesterday = new Date(today)
  yesterday.setDate(yesterday.getDate() - 1)

  let streak = 0
  let checkDate = today

  for (let i = 0; i < sortedDays.length; i++) {
    const dayDate = sortedDays[i]
    dayDate.setHours(0, 0, 0, 0)

    if (i === 0 && dayDate.getTime() !== today.getTime() && dayDate.getTime() !== yesterday.getTime()) {
      break
    }

    const dayKey = `${dayDate.getFullYear()}-${String(dayDate.getMonth() + 1).padStart(2, '0')}-${String(dayDate.getDate()).padStart(2, '0')}`
    if (days[dayKey]?.completed) {
      streak++
      checkDate = new Date(dayDate)
      checkDate.setDate(checkDate.getDate() - 1)
    } else {
      break
    }
  }

  return streak
}

export function isSameDay(date1, date2) {
  return date1.getFullYear() === date2.getFullYear() &&
         date1.getMonth() === date2.getMonth() &&
         date1.getDate() === date2.getDate()
}

export function getDayNumberFromStart(startDate, dateKey) {
  const start = new Date(startDate)
  const date = parseDateKey(dateKey)
  const diffTime = date.getTime() - start.getTime()
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
  return diffDays + 1
}
