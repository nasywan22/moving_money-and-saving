import { createApp } from 'vue'
import { createPinia } from 'pinia'

import './core.css'
import App from './App.vue'
import router from './pages/pusat-kendali-routing.ts'

const app = createApp(App)

app.use(createPinia())
app.use(router)

app.mount('#app')
