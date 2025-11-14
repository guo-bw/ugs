/**
 * 文件：src/main.ts
 * 模块：应用入口
 * 作用：初始化Vue应用、注入依赖并装配HTTP拦截器
 * 数据来源：[临时硬编码] 入口装配逻辑基于前端架构设计
 * 依赖：Vue 3、Pinia、Element Plus、应用内router与store
 * @created 2025-11-14
 * @modified 2025-11-14
 */
import { createApp } from 'vue'
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
import App from '@/app/App.vue'
import router from '@/app/router'
import { createPinia } from 'pinia'
import '@/styles/main.css'
import { initHttpClient } from '@/lib/http/httpClient'
import { useUserStore } from '@/shared/stores/userStore'

const app = createApp(App)
const pinia = createPinia()
app.use(pinia)

const userStore = useUserStore()
initHttpClient({
  getToken: () => userStore.token,
  onUnauthorized: () => userStore.forceLogout()
})

app.use(router)
app.use(ElementPlus)
app.mount('#app')
