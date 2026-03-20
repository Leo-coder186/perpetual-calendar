<script setup>
import { computed } from 'vue'
import { useCalendarStore } from '../stores/calendarStore'

const props = defineProps({
  day: {
    type: Object,
    required: true
  }
})

const store = useCalendarStore()

const isSelected = computed(() => store.selectedDate === props.day.date)

const isWeekend = computed(() => {
  const date = new Date(props.day.date)
  const day = date.getDay()
  return day === 0 || day === 6
})

function handleClick() {
  if (props.day.isCurrentMonth) {
    store.selectDate(props.day.date)
  }
}
</script>

<template>
  <div
    class="day-cell"
    :class="{
      'other-month': !day.isCurrentMonth,
      'today': day.isToday,
      'selected': isSelected,
      'weekend': isWeekend
    }"
    @click="handleClick"
  >
    <span class="day-number">{{ day.day }}</span>
    <span v-if="day.festival" class="festival">{{ day.festival }}</span>
    <span v-else-if="day.solarTerm" class="solar-term">{{ day.solarTerm }}</span>
    <span v-else-if="day.lunarFestival" class="lunar-festival">{{ day.lunarFestival }}</span>
    <span v-else class="lunar">{{ day.lunar }}</span>
  </div>
</template>

<style scoped>
.day-cell {
  aspect-ratio: 1;
  padding: 4px 2px;
  text-align: center;
  cursor: pointer;
  border-radius: 12px;
  transition: all 0.15s;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 52px;
  -webkit-tap-highlight-color: transparent;
}

.day-cell:active {
  transform: scale(0.95);
}

.day-cell.other-month {
  opacity: 0.3;
}

.day-cell.today {
  background: #f0f0f5;
}

.day-cell.today .day-number {
  background: #007aff;
  color: white;
  width: 28px;
  height: 28px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.day-cell.selected {
  background: #007aff;
}

.day-cell.selected .day-number,
.day-cell.selected .lunar,
.day-cell.selected .festival,
.day-cell.selected .solar-term,
.day-cell.selected .lunar-festival {
  color: white;
}

.day-cell.selected .lunar {
  opacity: 0.8;
}

.day-number {
  font-size: 17px;
  font-weight: 500;
  color: #000;
  line-height: 1.2;
}

.day-cell.weekend .day-number {
  color: #ff3b30;
}

.day-cell.selected.weekend .day-number {
  color: white;
}

.festival {
  font-size: 10px;
  color: #ff3b30;
  font-weight: 600;
  line-height: 1.2;
}

.solar-term {
  font-size: 10px;
  color: #34c759;
  font-weight: 600;
  line-height: 1.2;
}

.lunar-festival {
  font-size: 10px;
  color: #ff9500;
  font-weight: 600;
  line-height: 1.2;
}

.lunar {
  font-size: 10px;
  color: #8e8e93;
  line-height: 1.2;
  margin-top: 1px;
}
</style>
