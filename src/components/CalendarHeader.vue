<script setup>
import { computed } from 'vue'
import { useCalendarStore } from '../stores/calendarStore'

const store = useCalendarStore()

const currentYear = computed(() => store.currentYear)
const currentMonth = computed(() => store.currentMonth)
const yearInfo = computed(() => store.yearInfo)

const monthNames = ['一月', '二月', '三月', '四月', '五月', '六月',
                    '七月', '八月', '九月', '十月', '十一月', '十二月']

// 生成年份数组
const years = computed(() => {
  const arr = []
  for (let i = 1900; i <= 2100; i++) {
    arr.push(i)
  }
  return arr
})

function onYearChange(e) {
  store.currentYear = parseInt(e.target.value)
}

function onMonthChange(e) {
  store.currentMonth = parseInt(e.target.value)
}
</script>

<template>
  <div class="calendar-header">
    <div class="header-row">
      <div class="nav-buttons">
        <button class="nav-btn" @click="store.prevMonth">
          <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
            <path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z"/>
          </svg>
        </button>
        <button class="nav-btn" @click="store.nextMonth">
          <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
            <path d="M8.59 16.59L10 18l6-6-6-6-1.41 1.41L13.17 12z"/>
          </svg>
        </button>
      </div>

      <div class="year-month">
        <select class="ym-select" :value="currentYear" @change="onYearChange">
          <option v-for="year in years" :key="year" :value="year">{{ year }}年</option>
        </select>
        <select class="ym-select" :value="currentMonth" @change="onMonthChange">
          <option v-for="(month, index) in monthNames" :key="index" :value="index + 1">{{ month }}</option>
        </select>
      </div>

      <button class="today-btn" @click="store.goToday">今天</button>
    </div>

    <div class="year-info" v-if="yearInfo">
      <span class="zodiac">{{ yearInfo.zodiac }}年</span>
      <span class="tian-zhi">{{ yearInfo.tianGanDiZhi }}</span>
    </div>
  </div>
</template>

<style scoped>
.calendar-header {
  padding: 16px 20px;
  background: rgba(255, 255, 255, 0.95);
  border-radius: 20px;
  margin-bottom: 16px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
}

.header-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.nav-buttons {
  display: flex;
  gap: 8px;
}

.nav-btn {
  width: 32px;
  height: 32px;
  border: none;
  background: #f5f5f7;
  border-radius: 50%;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #007aff;
  transition: all 0.2s;
}

.nav-btn:hover {
  background: #e8e8ed;
}

.nav-btn:active {
  transform: scale(0.95);
}

.year-month {
  display: flex;
  gap: 8px;
}

.ym-select {
  padding: 6px 12px;
  font-size: 17px;
  font-weight: 600;
  border: none;
  background: transparent;
  color: #000;
  cursor: pointer;
  border-radius: 8px;
  outline: none;
  -webkit-appearance: none;
}

.ym-select:hover {
  background: #f5f5f7;
}

.today-btn {
  padding: 6px 16px;
  background: #007aff;
  color: white;
  border: none;
  border-radius: 16px;
  cursor: pointer;
  font-size: 15px;
  font-weight: 500;
  transition: all 0.2s;
}

.today-btn:hover {
  background: #0056cc;
}

.today-btn:active {
  transform: scale(0.97);
}

.year-info {
  display: flex;
  justify-content: center;
  gap: 16px;
  margin-top: 12px;
  padding-top: 12px;
  border-top: 1px solid #e5e5ea;
}

.zodiac {
  color: #ff9500;
  font-size: 14px;
  font-weight: 500;
}

.tian-zhi {
  color: #5856d6;
  font-size: 14px;
  font-weight: 500;
}
</style>
