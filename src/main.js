import { createApp } from 'vue'
import App from './App.vue'
import routers from "@/router"
import style from "@/assets/style/style.css"
import Particles from "vue3-particles"

const app = createApp(App)
app.use(style)
app.use(routers)
app.use(Particles)
app.mount('#app')
