<script setup>
import CalendarHeader from './components/CalendarHeader.vue'
import CalendarGrid from './components/CalendarGrid.vue'
import DateDetail from './components/DateDetail.vue'
</script>

<template>
  <div class="app">
    <h1 class="title">日历</h1>

    <div class="main-container">
      <div class="calendar-section">
        <CalendarHeader />
        <CalendarGrid />
      </div>
      <div class="detail-section">
        <DateDetail />
      </div>
    </div>
  </div>
</template>

<style scoped>
.app {
  max-width: 1000px;
  margin: 0 auto;
  padding: 20px 16px 40px;
  min-height: 100vh;
  -webkit-font-smoothing: antialiased;
}

.title {
  text-align: center;
  color: #000;
  font-size: 34px;
  font-weight: 700;
  margin-bottom: 24px;
}

.main-container {
  display: grid;
  grid-template-columns: 1fr 300px;
  gap: 16px;
}

.calendar-section {
  min-width: 0;
}

.detail-section {
  position: sticky;
  top: 20px;
}

@media (max-width: 768px) {
  .main-container {
    grid-template-columns: 1fr;
  }

  .detail-section {
    position: static;
  }
}
</style>
