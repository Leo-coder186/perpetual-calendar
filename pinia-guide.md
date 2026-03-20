# Pinia 实例创建指南

## 什么是 Pinia？

Pinia 是 Vue 3 的官方状态管理库，类似于 Vue 2 中的 Vuex，但更轻量、更直观。

## 创建 Pinia 实例

### 1. 安装 Pinia

```bash
pnpm add pinia
# 或
npm install pinia
```

### 2. 在 main.js 中创建实例

```javascript
import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'

// 创建 pinia 实例
const pinia = createPinia()

const app = createApp(App)
// 使用 pinia
app.use(pinia)

app.mount('#app')
```

## 核心概念

### Store（仓库）

Pinia 使用 "store" 来存储状态，类似于 Vue 组件中的 `data`，但它是响应式的并且可以在多个组件之间共享。

```javascript
// stores/counter.js
import { defineStore } from 'pinia'

export const useCounterStore = defineStore('counter', {
  state: () => ({
    count: 0
  }),
  getters: {
    doubleCount: (state) => state.count * 2
  },
  actions: {
    increment() {
      this.count++
    }
  }
})
```

### 在组件中使用 Store

```vue
<script setup>
import { useCounterStore } from './stores/counter'

const store = useCounterStore()
</script>

<template>
  <div>
    <p>Count: {{ store.count }}</p>
    <p>Double: {{ store.doubleCount }}</p>
    <button @click="store.increment">+1</button>
  </div>
</template>
```

## 完整示例代码

修改后的 [main.js](src/main.js)：

```javascript
import { createApp } from 'vue'
import { createPinia } from 'pinia'
import './style.css'
import App from './App.vue'

// 创建 pinia 实例
const pinia = createPinia()

const app = createApp(App)
// 使用 pinia
app.use(pinia)

app.mount('#app')
```

## Pinia 的优势

1. **更简单的 API** - 不需要 mutations，只有 state、getters 和 actions
2. **TypeScript 支持** - 完美的类型推断
3. **模块化** - 无需手动模块嵌套
4. **体积小** - 约 1KB
5. **Devtools 支持** - 支持 Vue Devtools 调试
