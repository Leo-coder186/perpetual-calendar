import { defineStore } from 'pinia'

// 定义 counter store
export const useCounterStore = defineStore('counter', {
  // state - 状态（类似组件的 data）
  state: () => ({
    count: 0,
    name: '计数器'
  }),

  // getters - 计算属性（类似组件的 computed）
  getters: {
    // 获取倍数
    doubleCount: (state) => state.count * 2,
    // 获取三倍
    tripleCount: (state) => state.count * 3,
  },

  // actions - 方法（类似组件的 methods）
  actions: {
    // 加法
    increment() {
      this.count++
    },
    // 减法
    decrement() {
      this.count--
    },
    // 自定义步长
    incrementBy(amount) {
      this.count += amount
    },
    // 重置
    reset() {
      this.count = 0
    }
  }
})
