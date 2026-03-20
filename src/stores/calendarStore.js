import { defineStore } from 'pinia'
import { getLunarDate } from '../utils/lunar'

export const useCalendarStore = defineStore('calendar', {
  state: () => ({
    currentYear: new Date().getFullYear(),
    currentMonth: new Date().getMonth() + 1,
    selectedDate: null,
    today: new Date().getFullYear() + '-' +
          String(new Date().getMonth() + 1).padStart(2, '0') + '-' +
          String(new Date().getDate()).padStart(2, '0')
  }),

  getters: {
    calendarDays: (state) => {
      const days = []
      const year = state.currentYear
      const month = state.currentMonth

      const daysInMonth = new Date(year, month, 0).getDate()
      const firstDay = new Date(year, month - 1, 1).getDay()
      const prevMonthDays = new Date(year, month - 1, 0).getDate()

      // 上月
      for (let i = firstDay - 1; i >= 0; i--) {
        const day = prevMonthDays - i
        const date = getDateStr(year, month - 1, day)
        const lunar = getLunarDate(year, month - 1, day)

        days.push({
          day,
          date,
          isCurrentMonth: false,
          ...lunar,
          isToday: false
        })
      }

      // 当月
      for (let day = 1; day <= daysInMonth; day++) {
        const date = getDateStr(year, month, day)
        const lunar = getLunarDate(year, month, day)

        days.push({
          day,
          date,
          isCurrentMonth: true,
          ...lunar,
          isToday: date === state.today
        })
      }

      // 下月
      const remaining = 42 - days.length
      for (let day = 1; day <= remaining; day++) {
        const date = getDateStr(year, month + 1, day)
        const lunar = getLunarDate(year, month + 1, day)

        days.push({
          day,
          date,
          isCurrentMonth: false,
          ...lunar,
          isToday: false
        })
      }

      return days
    },

    yearInfo: (state) => {
      const lunar = getLunarDate(state.currentYear, 1, 1)
      return {
        zodiac: lunar.zodiac,
        tianGanDiZhi: lunar.tianGanDiZhiYear
      }
    },

    selectedDateInfo: (state) => {
      if (!state.selectedDate) return null

      const [year, month, day] = state.selectedDate.split('-').map(Number)
      const lunar = getLunarDate(year, month, day)

      return {
        year,
        month,
        day,
        lunar,
        weekDay: getWeekDay(year, month, day)
      }
    }
  },

  actions: {
    prevMonth() {
      if (this.currentMonth === 1) {
        this.currentMonth = 12
        this.currentYear--
      } else {
        this.currentMonth--
      }
    },

    nextMonth() {
      if (this.currentMonth === 12) {
        this.currentMonth = 1
        this.currentYear++
      } else {
        this.currentMonth++
      }
    },

    prevYear() {
      this.currentYear--
    },

    nextYear() {
      this.currentYear++
    },

    goToday() {
      const today = new Date()
      this.currentYear = today.getFullYear()
      this.currentMonth = today.getMonth() + 1
    },

    selectDate(date) {
      this.selectedDate = date
    }
  }
})

function getDateStr(year, month, day) {
  if (month > 12) {
    month = 1
    year++
  } else if (month < 1) {
    month = 12
    year--
  }
  return `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`
}

function getWeekDay(year, month, day) {
  const weekDays = ['星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六']
  return weekDays[new Date(year, month - 1, day).getDay()]
}
