# Vue3 + Pinia 万年历

一个精美的 Web 万年历应用，使用 Vue 3 + Vite + Pinia 构建，支持公历、农历、节气和节日显示，采用苹果 iOS 风格设计。

## 功能特性

- **公历/农历显示** - 完整的农历算法，支持 1900-2100 年
- **干支纪年** - 天干地支、生肖显示
- **节气计算** - 二十四节气精准计算
- **节日查询** - 公历节日、农历节日一览
- **日期详情** - 点击日期查看详细信息
- **iOS 风格** - 优雅的苹果设计语言
- **响应式布局** - 适配桌面端和移动端

## 技术栈

- Vue 3.5
- Pinia 3.0 (状态管理)
- Vite 8.0 (构建工具)
- 原生 JavaScript 农历算法

## 项目结构

```
src/
├── main.js              # 入口文件
├── style.css            # 全局样式
├── App.vue              # 根组件
├── utils/
│   └── lunar.js         # 农历计算核心
├── stores/
│   └── calendarStore.js # Pinia 日历状态管理
└── components/
    ├── CalendarHeader.vue  # 顶部导航
    ├── CalendarGrid.vue    # 月历网格
    ├── DayCell.vue         # 日期单元格
    └── DateDetail.vue      # 日期详情面板
```

## 快速开始

### 安装依赖

```bash
npm install
# 或
pnpm install
```

### 启动开发服务器

```bash
npm run dev
```

### 构建生产版本

```bash
npm run build
```

## Pinia 状态管理

本项目展示了 Pinia 的核心用法：

```javascript
// stores/calendarStore.js
import { defineStore } from 'pinia'

export const useCalendarStore = defineStore('calendar', {
  state: () => ({
    currentYear: new Date().getFullYear(),
    currentMonth: new Date().getMonth() + 1,
    selectedDate: null,
    today: '2026-03-20'
  }),

  getters: {
    // 计算当前月的日历数据
    calendarDays: (state) => { ... },
    // 获取选中日期的详细信息
    selectedDateInfo: (state) => { ... }
  },

  actions: {
    prevMonth() { ... },
    nextMonth() { ... },
    selectDate(date) { ... }
  }
})
```

## 使用

1. 点击左右箭头切换月份
2. 点击年份可切换年份
3. 点击「今天」按钮快速回到当月
4. 点击任意日期查看详细信息（农历、干支、生肖、节日等）

## 许可证

MIT License
