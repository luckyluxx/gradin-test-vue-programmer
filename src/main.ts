import { createApp } from 'vue'
import './style.css'
import '@/plugins/dayjs' // use dayjs
import App from '@/App.vue'
import { router } from '@/plugins/route/router'
import { piniaInstance } from '@/plugins/pinia'

const app = createApp(App)

app.use(router)
app.use(piniaInstance)

app.mount('#app')
