<template>
  <div class="space-y-8">
    <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
      <div>
        <h1 class="text-3xl font-extrabold tracking-tight">Resource Management</h1>
        <p class="text-slate-500 dark:text-slate-400 mt-1">Monitor availability and performance of your assets.</p>
      </div>
      <button 
        @click="handleAddResource"
        class="px-4 py-2 bg-primary-600 text-white rounded-xl text-sm font-bold shadow-lg shadow-primary-500/20 hover:bg-primary-700 transition-all flex items-center space-x-2"
      >
        <PlusIcon class="w-4 h-4" />
        <span>Add Resource</span>
      </button>
    </div>

    <!-- Resource Overview Grid -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      <div 
        v-for="resource in store.resources" 
        :key="resource.id"
        class="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden hover:shadow-md transition-all group"
      >
        <div class="p-6">
          <div class="flex items-center justify-between mb-6">
            <div 
              class="w-12 h-12 rounded-2xl flex items-center justify-center transition-transform group-hover:scale-110"
              :class="{
                'bg-blue-100 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400': resource.type === 'Room',
                'bg-amber-100 text-amber-600 dark:bg-amber-900/20 dark:text-amber-400': resource.type === 'Equipment',
                'bg-emerald-100 text-emerald-600 dark:bg-emerald-900/20 dark:text-emerald-400': resource.type === 'Staff',
              }"
            >
              <component :is="getIcon(resource.type)" class="w-6 h-6" />
            </div>
            <div 
              class="px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider"
              :class="{
                'bg-emerald-100 text-emerald-600 dark:bg-emerald-900/20 dark:text-emerald-400': resource.status === 'available',
                'bg-amber-100 text-amber-600 dark:bg-amber-900/20 dark:text-amber-400': resource.status === 'maintenance',
                'bg-red-100 text-red-600 dark:bg-red-900/20 dark:text-red-400': resource.status === 'busy',
              }"
            >
              {{ resource.status }}
            </div>
          </div>
          <h3 class="text-xl font-bold mb-1">{{ resource.name }}</h3>
          <p class="text-xs text-slate-500 font-medium uppercase tracking-widest mb-4">{{ resource.type }}</p>
          
          <div class="space-y-4">
            <div class="flex items-center justify-between py-2 border-b border-slate-50 dark:border-slate-800/50">
              <span class="text-xs text-slate-500 font-medium">Capacity</span>
              <span class="text-sm font-bold">{{ resource.capacity }} {{ resource.type === 'Room' ? 'People' : 'Units' }}</span>
            </div>
            <div class="flex items-center justify-between py-2 border-b border-slate-50 dark:border-slate-800/50">
              <span class="text-xs text-slate-500 font-medium">Utilization</span>
              <span class="text-sm font-bold">{{ getUtilization(resource.id) }}%</span>
            </div>
            <div class="flex items-center justify-between py-2">
              <span class="text-xs text-slate-500 font-medium">Next Available</span>
              <span class="text-xs font-bold text-primary-500">Today, 2:00 PM</span>
            </div>
          </div>
        </div>
        <div class="p-4 bg-slate-50 dark:bg-slate-800/50 flex items-center justify-between">
          <div class="flex -space-x-2">
            <img 
              v-for="i in 3" 
              :key="i"
              :src="`https://i.pravatar.cc/150?u=${resource.id}-${i}`" 
              class="w-6 h-6 rounded-full border-2 border-white dark:border-slate-900 ring-1 ring-slate-200 dark:ring-slate-700" 
            />
          </div>
          <div class="flex items-center space-x-2">
            <button 
              @click="schedulingStore.toggleNewAppointmentModal(true)"
              class="p-2 hover:bg-white dark:hover:bg-slate-700 rounded-lg transition-colors"
            >
              <CalendarIcon class="w-4 h-4 text-slate-500" />
            </button>
            <button 
              @click="handleResourceSettings(resource)"
              class="p-2 hover:bg-white dark:hover:bg-slate-700 rounded-lg transition-colors"
            >
              <Settings2Icon class="w-4 h-4 text-slate-500" />
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { 
  PlusIcon, 
  HomeIcon, 
  Settings2Icon, 
  CalendarIcon, 
  LaptopIcon, 
  ActivityIcon 
} from 'lucide-vue-next'
import { useSchedulingStore } from '../stores/useSchedulingStore'
import { useNotificationStore } from '../stores/useNotificationStore'

const store = useSchedulingStore()
const schedulingStore = useSchedulingStore()
const notificationStore = useNotificationStore()

const handleAddResource = () => {
  notificationStore.addNotification({
    title: 'Action Restricted',
    message: 'Adding resources requires Administrator privileges.',
    type: 'warning'
  })
  alert('In this demo, resource management is read-only.')
}

const handleResourceSettings = (resource) => {
  alert(`Settings for ${resource.name}: Maintenance schedules, Capacity limits, and Permissions.`)
}

const getIcon = (type) => {
  switch (type) {
    case 'Room': return HomeIcon
    case 'Equipment': return LaptopIcon
    case 'Staff': return ActivityIcon
    default: return ActivityIcon
  }
}

const getUtilization = (id) => {
  // Mock utilization calculation
  return Math.floor(Math.random() * (95 - 40 + 1)) + 40
}
</script>
