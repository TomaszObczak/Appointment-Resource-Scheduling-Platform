<template>
  <aside 
    class="fixed left-0 top-0 h-full w-64 bg-slate-900 text-white transition-all duration-300 z-50 overflow-y-auto"
    :class="{ '-translate-x-full lg:translate-x-0': !isOpen }"
  >
    <div class="p-6">
      <div class="flex items-center space-x-3 mb-10">
        <div class="w-8 h-8 bg-primary-500 rounded-lg flex items-center justify-center">
          <CalendarIcon class="w-5 h-5 text-white" />
        </div>
        <span class="text-xl font-bold tracking-tight">Schedulix</span>
      </div>

      <nav class="space-y-1">
        <router-link 
          v-for="item in navItems" 
          :key="item.path"
          :to="item.path"
          class="flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200 group"
          :class="[
            $route.path === item.path 
              ? 'bg-primary-600 text-white' 
              : 'text-slate-400 hover:bg-slate-800 hover:text-white'
          ]"
        >
          <component :is="item.icon" class="w-5 h-5" />
          <span class="font-medium text-sm">{{ item.name }}</span>
        </router-link>
      </nav>

      <div class="mt-20 px-4">
        <div class="bg-slate-800 rounded-2xl p-4">
          <p class="text-xs text-slate-500 uppercase tracking-wider font-bold mb-3">System Status</p>
          <div class="flex items-center justify-between mb-2">
            <span class="text-xs text-slate-300">Uptime</span>
            <span class="text-xs text-emerald-400 font-medium">99.9%</span>
          </div>
          <div class="w-full bg-slate-700 h-1.5 rounded-full overflow-hidden">
            <div class="bg-emerald-400 h-full w-[99.9%]"></div>
          </div>
        </div>
      </div>
    </div>
  </aside>
</template>

<script setup>
import { 
  LayoutDashboardIcon, 
  CalendarIcon, 
  BookOpenIcon, 
  UsersIcon, 
  BarChart3Icon, 
  SettingsIcon 
} from 'lucide-vue-next'

defineProps({
  isOpen: Boolean
})

const navItems = [
  { name: 'Dashboard', path: '/', icon: LayoutDashboardIcon },
  { name: 'Calendar', path: '/calendar', icon: CalendarIcon },
  { name: 'Bookings', path: '/bookings', icon: BookOpenIcon },
  { name: 'Resources', path: '/resources', icon: UsersIcon },
  { name: 'Analytics', path: '/analytics', icon: BarChart3Icon },
  { name: 'Settings', path: '/settings', icon: SettingsIcon },
]
</script>
