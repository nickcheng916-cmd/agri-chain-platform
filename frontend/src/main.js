import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router'
import './styles/base.css'
import './styles/layout.css'
import './styles/components.css'
import './styles/responsive.css'

// Import seed data first to register it
import './api/seedData.js'
import { initDemoDataIfNeeded } from './api/storage.js'

const app = createApp(App)
const pinia = createPinia()

app.use(pinia)
app.use(router)

// Initialize demo data
initDemoDataIfNeeded()

app.mount('#app')
