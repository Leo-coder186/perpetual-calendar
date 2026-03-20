<script setup>
import { computed } from 'vue'
import { useCalendarStore } from '../stores/calendarStore'
import DayCell from './DayCell.vue'

const store = useCalendarStore()

const weekDays = ['日', '一', '二', '三', '四', '五', '六']
const calendarDays = computed(() => store.calendarDays)
</script>

<template>
  <div class="calendar-grid-wrapper">
    <div class="week-header">
      <div
        v-for="day in weekDays"
        :key="day"
        class="week-day"
        :class="{ weekend: day === '日' || day === '六' }"
      >
        {{ day }}
      </div>
    </div>

    <div class="calendar-grid">
      <DayCell
        v-for="(day, index) in calendarDays"
        :key="index"
        :day="day"
      />
    </div>
  </div>
</template>

<style scoped>
.calendar-grid-wrapper {
  background: white;
  border-radius: 20px;
  padding: 16px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
}

.week-header {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  text-align: center;
  margin-bottom: 8px;
}

.week-day {
  padding: 12px 0;
  font-size: 13px;
  font-weight: 600;
  color: #8e8e93;
}

.week-day.weekend {
  color: #ff3b30;
}

.calendar-grid {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 4px;
}
</style>
