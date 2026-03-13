<template>
  <div class="space-y-8">
    <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
      <div>
        <h1 class="text-3xl font-extrabold tracking-tight">System Settings</h1>
        <p class="text-slate-500 dark:text-slate-400 mt-1">Configure your organization's scheduling environment.</p>
      </div>
      <button 
        @click="handleSave"
        class="px-6 py-2.5 bg-primary-600 text-white rounded-xl text-sm font-bold shadow-lg shadow-primary-500/20 hover:bg-primary-700 transition-all"
      >
        Save All Changes
      </button>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <!-- Settings Sidebar -->
      <div class="lg:col-span-1 space-y-4">
        <div class="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm p-4">
          <button 
            v-for="section in ['General', 'Security', 'Notifications', 'Resources', 'Billing']" 
            :key="section"
            @click="activeSection = section"
            class="w-full flex items-center justify-between px-4 py-3 rounded-xl transition-all group"
            :class="[
              activeSection === section 
                ? 'bg-primary-50 dark:bg-primary-900/10 text-primary-600 dark:text-primary-400' 
                : 'text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white'
            ]"
          >
            <span class="text-sm font-bold">{{ section }}</span>
            <ChevronRightIcon class="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </button>
        </div>

        <div class="bg-gradient-to-br from-primary-600 to-indigo-700 rounded-3xl p-6 text-white shadow-xl shadow-primary-500/20 overflow-hidden relative">
          <div class="relative z-10">
            <h3 class="text-lg font-bold mb-2">Pro Plan Active</h3>
            <p class="text-xs text-primary-100 mb-6 leading-relaxed">You have 12 seats left. Upgrade to Enterprise for unlimited access.</p>
            <button class="w-full py-2.5 bg-white text-primary-600 rounded-xl text-xs font-bold hover:bg-primary-50 transition-colors">
              Manage Subscription
            </button>
          </div>
          <ZapIcon class="w-32 h-32 absolute -bottom-8 -right-8 text-white/10" />
        </div>
      </div>

      <!-- Settings Content -->
      <div class="lg:col-span-2 space-y-8">
        <!-- General Section -->
        <div v-if="activeSection === 'General'" class="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
          <div class="p-8 border-b border-slate-100 dark:border-slate-800">
            <h3 class="text-xl font-bold mb-1">General Settings</h3>
            <p class="text-xs text-slate-500">Global configuration for your workspace.</p>
          </div>
          <div class="p-8 space-y-8">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div class="space-y-2">
                <label class="text-xs font-bold text-slate-500 uppercase tracking-widest">Organization Name</label>
                <input type="text" value="Global Schedulix Enterprise" class="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border-none rounded-xl text-sm focus:ring-2 focus:ring-primary-500/20 outline-none" />
              </div>
              <div class="space-y-2">
                <label class="text-xs font-bold text-slate-500 uppercase tracking-widest">System Timezone</label>
                <select class="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border-none rounded-xl text-sm focus:ring-2 focus:ring-primary-500/20 outline-none">
                  <option>(GMT-05:00) Eastern Time</option>
                  <option>(GMT+00:00) London</option>
                  <option>(GMT+01:00) Warsaw</option>
                </select>
              </div>
            </div>

            <div class="space-y-2">
              <label class="text-xs font-bold text-slate-500 uppercase tracking-widest">Workspace Domain</label>
              <div class="flex">
                <input type="text" value="schedulix-ent" class="flex-1 px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border-none rounded-l-xl text-sm focus:ring-2 focus:ring-primary-500/20 outline-none" />
                <span class="px-4 py-2.5 bg-slate-100 dark:bg-slate-700 text-slate-500 rounded-r-xl text-sm font-medium">.schedulix.io</span>
              </div>
            </div>

            <div class="pt-8 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
              <div>
                <h4 class="text-sm font-bold">Public Booking Page</h4>
                <p class="text-xs text-slate-500 mt-1">Allow external clients to book appointments.</p>
              </div>
              <div 
                class="w-12 h-6 rounded-full p-1 cursor-pointer transition-colors"
                :class="isBookingEnabled ? 'bg-primary-600' : 'bg-slate-300 dark:bg-slate-700'"
                @click="isBookingEnabled = !isBookingEnabled"
              >
                <div 
                  class="w-4 h-4 bg-white rounded-full transition-transform"
                  :class="isBookingEnabled ? 'translate-x-6' : 'translate-x-0'"
                ></div>
              </div>
            </div>
          </div>
        </div>

        <!-- Security Section -->
        <div v-if="activeSection === 'Security'" class="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
          <div class="p-8 border-b border-slate-100 dark:border-slate-800">
            <h3 class="text-xl font-bold mb-1">Security & Access</h3>
            <p class="text-xs text-slate-500">Protect your data and manage permissions.</p>
          </div>
          <div class="p-8 space-y-8">
            <div class="flex items-center space-x-4 p-4 bg-amber-50 dark:bg-amber-900/10 border border-amber-200 dark:border-amber-900/30 rounded-2xl">
              <div class="p-2 bg-amber-100 dark:bg-amber-900/30 rounded-lg">
                <ShieldAlertIcon class="w-5 h-5 text-amber-600" />
              </div>
              <div>
                <p class="text-sm font-bold text-amber-900 dark:text-amber-200">Two-Factor Authentication Recommended</p>
                <p class="text-xs text-amber-700 dark:text-amber-400 mt-0.5">Your account is currently only protected by a password.</p>
              </div>
            </div>

            <div class="space-y-4">
              <h4 class="text-sm font-bold">Recent Activity</h4>
              <div v-for="i in 3" :key="i" class="flex items-center justify-between py-3 border-b border-slate-50 dark:border-slate-800 last:border-0">
                <div class="flex items-center space-x-3">
                  <div class="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center">
                    <MonitorIcon class="w-4 h-4 text-slate-500" />
                  </div>
                  <div>
                    <p class="text-xs font-bold">Chrome on Windows 11</p>
                    <p class="text-[10px] text-slate-500">192.168.1.{{ i }} • New York, USA</p>
                  </div>
                </div>
                <span class="text-[10px] text-slate-400 font-medium">{{ i === 1 ? 'Current Session' : i + ' hours ago' }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { 
  ChevronRightIcon, 
  ZapIcon, 
  ShieldAlertIcon, 
  MonitorIcon,
  BellIcon,
  KeyIcon,
  DatabaseIcon, 
  CreditCardIcon 
} from 'lucide-vue-next'
import { useNotificationStore } from '../stores/useNotificationStore'

const notificationStore = useNotificationStore()
const activeSection = ref('General')
const isBookingEnabled = ref(true)

const handleSave = () => {
  notificationStore.addNotification({
    title: 'Settings Saved',
    message: 'System configuration updated successfully.',
    type: 'success'
  })
}
</script>
