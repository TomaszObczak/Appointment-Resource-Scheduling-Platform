<template>
  <header class="h-16 border-b border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md sticky top-0 z-40 px-6 flex items-center justify-between">
    <div class="flex items-center space-x-4">
      <button 
        @click="$emit('toggleSidebar')" 
        class="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg lg:hidden"
      >
        <MenuIcon class="w-5 h-5 text-slate-500" />
      </button>
      <div class="relative group">
        <SearchIcon class="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary-500 transition-colors" />
        <input 
          type="text" 
          placeholder="Search appointments, staff..." 
          class="pl-10 pr-4 py-2 bg-slate-100 dark:bg-slate-800 border-none rounded-xl text-sm w-64 focus:ring-2 focus:ring-primary-500/20 transition-all outline-none"
        />
      </div>
    </div>

    <div class="flex items-center space-x-4">
      <a 
        href="#" 
        class="hidden sm:flex items-center space-x-2 px-3 py-1.5 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 rounded-lg text-xs font-bold hover:bg-emerald-500/20 transition-all"
      >
        <div class="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
        <span>Live Demo</span>
      </a>
      <button 
        @click="schedulingStore.toggleNewAppointmentModal(true)"
        class="hidden md:flex items-center space-x-2 px-3 py-1.5 bg-primary-600 text-white rounded-lg text-xs font-bold hover:bg-primary-700 transition-all shadow-sm"
      >
        <PlusIcon class="w-3.5 h-3.5" />
        <span>New</span>
      </button>
      <div class="relative">
        <button 
          @click="toggleNotifications"
          class="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg relative"
        >
          <BellIcon class="w-5 h-5 text-slate-500" />
          <span 
            v-if="notificationStore.unreadCount > 0"
            class="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white dark:border-slate-900"
          ></span>
        </button>
        
        <!-- Notifications Dropdown -->
        <div 
          v-if="showNotifications"
          v-click-outside="() => showNotifications = false"
          class="absolute right-0 mt-3 w-80 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl shadow-xl overflow-hidden z-50 animate-in fade-in zoom-in duration-200"
        >
          <div class="p-4 border-b border-slate-100 dark:border-slate-700 flex items-center justify-between">
            <h3 class="font-bold text-sm">Notifications</h3>
            <button @click="notificationStore.markAllAsRead" class="text-xs text-primary-500 hover:text-primary-600 font-medium">Mark all as read</button>
          </div>
          <div class="max-h-96 overflow-y-auto">
            <div 
              v-for="notif in notificationStore.notifications" 
              :key="notif.id"
              class="p-4 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors border-b border-slate-50 dark:border-slate-700 last:border-0"
              :class="{ 'bg-primary-50/50 dark:bg-primary-900/10': !notif.read }"
            >
              <div class="flex items-start space-x-3">
                <div 
                  class="w-8 h-8 rounded-full flex items-center justify-center shrink-0"
                  :class="{
                    'bg-blue-100 text-blue-600': notif.type === 'info',
                    'bg-amber-100 text-amber-600': notif.type === 'warning',
                    'bg-emerald-100 text-emerald-600': notif.type === 'success',
                  }"
                >
                  <component :is="getIcon(notif.type)" class="w-4 h-4" />
                </div>
                <div class="flex-1">
                  <p class="text-sm font-bold">{{ notif.title }}</p>
                  <p class="text-xs text-slate-500 mt-0.5 leading-relaxed">{{ notif.message }}</p>
                  <p class="text-[10px] text-slate-400 mt-2">{{ notif.time }}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <button 
        @click="toggleTheme"
        class="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg"
      >
        <SunIcon v-if="isDark" class="w-5 h-5 text-slate-500" />
        <MoonIcon v-else class="w-5 h-5 text-slate-500" />
      </button>

      <div class="h-8 w-px bg-slate-200 dark:bg-slate-700 mx-2"></div>

      <div class="flex items-center space-x-3">
        <div class="text-right hidden sm:block">
          <p class="text-sm font-bold">Admin User</p>
          <p class="text-[10px] text-slate-500">Enterprise Admin</p>
        </div>
        <img 
          src="https://i.pravatar.cc/150?u=admin" 
          alt="Avatar" 
          class="w-8 h-8 rounded-xl ring-2 ring-primary-500/20"
        />
      </div>
    </div>
  </header>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { 
  MenuIcon, 
  SearchIcon, 
  BellIcon, 
  SunIcon, 
  MoonIcon,
  InfoIcon,
  AlertTriangleIcon,
  CheckCircle2Icon,
  PlusIcon
} from 'lucide-vue-next'
import { useNotificationStore } from '../../stores/useNotificationStore'
import { useSchedulingStore } from '../../stores/useSchedulingStore'

defineEmits(['toggleSidebar'])

const notificationStore = useNotificationStore()
const schedulingStore = useSchedulingStore()
const showNotifications = ref(false)
const isDark = ref(false)

const toggleNotifications = () => {
  showNotifications.value = !showNotifications.value
}

const toggleTheme = () => {
  isDark.value = !isDark.value
  if (isDark.value) {
    document.documentElement.classList.add('dark')
  } else {
    document.documentElement.classList.remove('dark')
  }
}

const getIcon = (type) => {
  switch (type) {
    case 'info': return InfoIcon
    case 'warning': return AlertTriangleIcon
    case 'success': return CheckCircle2Icon
    default: return InfoIcon
  }
}

// v-click-outside directive
const vClickOutside = {
  mounted(el, binding) {
    el.clickOutsideEvent = (event) => {
      if (!(el === event.target || el.contains(event.target))) {
        binding.value(event)
      }
    }
    document.addEventListener('click', el.clickOutsideEvent)
  },
  unmounted(el) {
    document.removeEventListener('click', el.clickOutsideEvent)
  }
}

onMounted(() => {
  isDark.value = document.documentElement.classList.contains('dark')
})
</script>
