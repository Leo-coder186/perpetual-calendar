<script setup>
import { computed } from 'vue'
import { useCalendarStore } from '../stores/calendarStore'

const store = useCalendarStore()

const selectedInfo = computed(() => store.selectedDateInfo)
</script>

<template>
  <div class="date-detail">
    <template v-if="selectedInfo">
      <!-- 公历日期 -->
      <div class="date-main">
        <div class="solar-date">
          {{ selectedInfo.month }}月{{ selectedInfo.day }}日
        </div>
        <div class="week-day">{{ selectedInfo.weekDay }}</div>
      </div>

      <!-- 农历信息 -->
      <div class="info-section">
        <div class="section-title">农历</div>
        <div class="lunar-display">
          <span class="lunar-month">{{ selectedInfo.lunar.displayMonth }}</span>
          <span class="lunar-day">{{ selectedInfo.lunar.dayStr }}</span>
          <span v-if="selectedInfo.lunar.isLeap" class="leap-badge">闰</span>
        </div>
      </div>

      <!-- 干支信息 -->
      <div class="info-section">
        <div class="section-title">时辰</div>
        <div class="gan-zhi-grid">
          <div class="gan-zhi-item">
            <span class="label">年</span>
            <span class="value">{{ selectedInfo.lunar.tianGanDiZhiYear }}</span>
          </div>
          <div class="gan-zhi-item">
            <span class="label">月</span>
            <span class="value">{{ selectedInfo.lunar.tianGanDiZhiMonth }}</span>
          </div>
          <div class="gan-zhi-item">
            <span class="label">日</span>
            <span class="value">{{ selectedInfo.lunar.tianGanDiZhiDay }}</span>
          </div>
          <div class="gan-zhi-item">
            <span class="label">生肖</span>
            <span class="value zodiac">{{ selectedInfo.lunar.zodiac }}</span>
          </div>
        </div>
      </div>

      <!-- 节日 -->
      <div v-if="selectedInfo.lunar.festival || selectedInfo.lunar.lunarFestival || selectedInfo.lunar.solarTerm" class="info-section">
        <div class="section-title">节日</div>
        <div class="festival-tags">
          <span v-if="selectedInfo.lunar.festival" class="festival-tag solar">{{ selectedInfo.lunar.festival }}</span>
          <span v-if="selectedInfo.lunar.lunarFestival" class="festival-tag lunar">{{ selectedInfo.lunar.lunarFestival }}</span>
          <span v-if="selectedInfo.lunar.solarTerm" class="festival-tag term">{{ selectedInfo.lunar.solarTerm }}</span>
        </div>
      </div>
    </template>

    <template v-else>
      <div class="no-selection">
        <div class="icon">📅</div>
        <p>点击日期查看详情</p>
      </div>
    </template>
  </div>
</template>

<style scoped>
.date-detail {
  background: white;
  border-radius: 20px;
  padding: 20px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
}

.date-main {
  text-align: center;
  margin-bottom: 16px;
  padding-bottom: 16px;
  border-bottom: 1px solid #f0f0f5;
}

.solar-date {
  font-size: 28px;
  font-weight: 700;
  color: #000;
}

.week-day {
  font-size: 14px;
  color: #8e8e93;
  margin-top: 4px;
}

.info-section {
  margin-bottom: 16px;
}

.section-title {
  font-size: 12px;
  font-weight: 600;
  color: #8e8e93;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  margin-bottom: 8px;
}

.lunar-display {
  display: flex;
  align-items: center;
  gap: 8px;
}

.lunar-month {
  font-size: 18px;
  font-weight: 600;
  color: #ff9500;
}

.lunar-day {
  font-size: 18px;
  font-weight: 600;
  color: #000;
}

.leap-badge {
  font-size: 11px;
  font-weight: 600;
  color: white;
  background: #ff9500;
  padding: 2px 6px;
  border-radius: 4px;
}

.gan-zhi-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 8px;
}

.gan-zhi-item {
  background: #f5f5f7;
  border-radius: 10px;
  padding: 10px;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.gan-zhi-item .label {
  font-size: 11px;
  color: #8e8e93;
}

.gan-zhi-item .value {
  font-size: 15px;
  font-weight: 600;
  color: #000;
  margin-top: 2px;
}

.gan-zhi-item .value.zodiac {
  color: #5856d6;
}

.festival-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.festival-tag {
  padding: 6px 12px;
  border-radius: 16px;
  font-size: 13px;
  font-weight: 600;
}

.festival-tag.solar {
  background: #fff0f0;
  color: #ff3b30;
}

.festival-tag.lunar {
  background: #fff5e6;
  color: #ff9500;
}

.festival-tag.term {
  background: #e6fff0;
  color: #34c759;
}

.no-selection {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 40px 20px;
  text-align: center;
}

.icon {
  font-size: 40px;
  margin-bottom: 12px;
}

.no-selection p {
  color: #8e8e93;
  font-size: 14px;
}
</style>
