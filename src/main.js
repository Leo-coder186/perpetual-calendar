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
