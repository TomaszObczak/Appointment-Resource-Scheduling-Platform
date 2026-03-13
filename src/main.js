import { createApp } from 'vue'
import { createPinia } from 'pinia'
import { createRouter, createWebHashHistory } from 'vue-router'
import App from './App.vue'
import './style.css'

// Views
const Dashboard = () => import('./views/Dashboard.vue')
const Calendar = () => import('./views/Calendar.vue')
const Bookings = () => import('./views/Bookings.vue')
const Resources = () => import('./views/Resources.vue')
const Analytics = () => import('./views/Analytics.vue')
const Settings = () => import('./views/Settings.vue')

const routes = [
  { path: '/', component: Dashboard, name: 'Dashboard' },
  { path: '/calendar', component: Calendar, name: 'Calendar' },
  { path: '/bookings', component: Bookings, name: 'Bookings' },
  { path: '/resources', component: Resources, name: 'Resources' },
  { path: '/analytics', component: Analytics, name: 'Analytics' },
  { path: '/settings', component: Settings, name: 'Settings' },
]

const router = createRouter({
  history: createWebHashHistory(),
  routes,
})

const pinia = createPinia()
const app = createApp(App)

app.use(pinia)
app.use(router)
app.mount('#app')
