<template>
  <div class="space-y-8">
    <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
      <div>
        <h1 class="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">Booking Management</h1>
        <p class="text-slate-500 dark:text-slate-400 mt-1">Full control over all appointments and scheduling tasks.</p>
      </div>
      <div class="flex items-center space-x-3">
        <div class="relative group">
          <SearchIcon class="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary-500 transition-colors" />
          <input 
            v-model="searchQuery"
            type="text" 
            placeholder="Search bookings..." 
            class="pl-10 pr-4 py-2.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-sm w-64 focus:ring-2 focus:ring-primary-500/20 transition-all outline-none"
          />
        </div>
        <button 
          @click="handleFilter"
          class="p-2.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
        >
          <FilterIcon class="w-5 h-5 text-slate-500" />
        </button>
      </div>
    </div>

    <!-- Booking Table Card -->
    <div class="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
      <div class="p-6 border-b border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-4">
        <div class="flex items-center space-x-2 bg-slate-100 dark:bg-slate-800 p-1 rounded-xl">
          <button 
            v-for="tab in ['All', 'Confirmed', 'Pending', 'Cancelled']" 
            :key="tab"
            @click="activeTab = tab"
            class="px-4 py-1.5 rounded-lg text-xs font-bold transition-all"
            :class="[
              activeTab === tab 
                ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm' 
                : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'
            ]"
          >
            {{ tab }}
          </button>
        </div>
        <div class="flex items-center space-x-3 text-xs font-bold text-slate-500">
          <span>Displaying {{ filteredBookings.length }} bookings</span>
          <div class="h-4 w-px bg-slate-200 dark:bg-slate-700"></div>
          <button @click="handleBulkActions" class="text-primary-500 hover:underline">Bulk Actions</button>
        </div>
      </div>

      <div class="overflow-x-auto">
        <table class="w-full text-left">
          <thead class="bg-slate-50 dark:bg-slate-800/50">
            <tr>
              <th class="px-6 py-4">
                <input type="checkbox" class="rounded border-slate-300 text-primary-600 focus:ring-primary-500" />
              </th>
              <th class="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Client & Service</th>
              <th class="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Staff & Resource</th>
              <th class="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Date & Time</th>
              <th class="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Status</th>
              <th class="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider text-right">Actions</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-100 dark:divide-slate-800">
            <tr v-for="app in filteredBookings" :key="app.id" class="hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors group">
              <td class="px-6 py-4">
                <input type="checkbox" class="rounded border-slate-300 text-primary-600 focus:ring-primary-500" />
              </td>
              <td class="px-6 py-4">
                <div class="flex flex-col">
                  <span class="text-sm font-bold">{{ app.clientName }}</span>
                  <span class="text-xs text-slate-500">{{ app.title }}</span>
                </div>
              </td>
              <td class="px-6 py-4">
                <div class="flex items-center space-x-3">
                  <img :src="store.getStaffById(app.staffId)?.avatar" class="w-7 h-7 rounded-full" />
                  <div class="flex flex-col">
                    <span class="text-xs font-medium">{{ store.getStaffById(app.staffId)?.name }}</span>
                    <span class="text-[10px] text-slate-400">{{ store.getResourceById(app.resourceId)?.name }}</span>
                  </div>
                </div>
              </td>
              <td class="px-6 py-4">
                <div class="flex flex-col">
                  <span class="text-xs font-bold">{{ formatDate(app.start) }}</span>
                  <span class="text-[10px] text-slate-500">{{ formatTimeRange(app.start, app.end) }}</span>
                </div>
              </td>
              <td class="px-6 py-4">
                <div class="flex items-center">
                  <span 
                    class="px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider flex items-center"
                    :class="{
                      'bg-emerald-100 text-emerald-600 dark:bg-emerald-900/20 dark:text-emerald-400': app.status === 'confirmed',
                      'bg-amber-100 text-amber-600 dark:bg-amber-900/20 dark:text-amber-400': app.status === 'pending',
                      'bg-red-100 text-red-600 dark:bg-red-900/20 dark:text-red-400': app.status === 'cancelled',
                      'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400': app.status === 'completed',
                    }"
                  >
                    <div 
                      class="w-1.5 h-1.5 rounded-full mr-1.5"
                      :class="{
                        'bg-emerald-500': app.status === 'confirmed',
                        'bg-amber-500': app.status === 'pending',
                        'bg-red-500': app.status === 'cancelled',
                        'bg-slate-500': app.status === 'completed',
                      }"
                    ></div>
                    {{ app.status }}
                  </span>
                </div>
              </td>
              <td class="px-6 py-4 text-right">
                <div class="flex items-center justify-end space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button @click="editBooking(app)" class="p-1.5 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors" title="Edit">
                    <Edit2Icon class="w-4 h-4 text-slate-500" />
                  </button>
                  <button @click="cancelBooking(app.id)" class="p-1.5 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors" title="Cancel">
                    <Trash2Icon class="w-4 h-4 text-red-500" />
                  </button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="p-6 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
        <button class="px-4 py-2 border border-slate-200 dark:border-slate-800 rounded-xl text-xs font-bold disabled:opacity-50 hover:bg-slate-50 transition-all" disabled>
          Previous
        </button>
        <div class="flex items-center space-x-1">
          <button class="w-8 h-8 flex items-center justify-center rounded-lg bg-primary-600 text-white text-xs font-bold shadow-sm shadow-primary-500/20">1</button>
          <button class="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-xs font-bold">2</button>
        </div>
        <button class="px-4 py-2 border border-slate-200 dark:border-slate-800 rounded-xl text-xs font-bold hover:bg-slate-50 transition-all">
          Next
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { 
  SearchIcon, 
  FilterIcon, 
  Edit2Icon, 
  Trash2Icon,
  MoreVerticalIcon
} from 'lucide-vue-next'
import { useSchedulingStore } from '../stores/useSchedulingStore'
import { useNotificationStore } from '../stores/useNotificationStore'
import { format } from 'date-fns'

const store = useSchedulingStore()
const notificationStore = useNotificationStore()
const searchQuery = ref('')
const activeTab = ref('All')

const handleFilter = () => {
  notificationStore.addNotification({
    title: 'Filter Applied',
    message: 'Displaying results based on current criteria.',
    type: 'info'
  })
}

const handleBulkActions = () => {
  alert('Please select items to perform bulk actions.')
}

const filteredBookings = computed(() => {
  let items = store.appointments

  if (activeTab.value !== 'All') {
    items = items.filter(a => a.status.toLowerCase() === activeTab.value.toLowerCase())
  }

  if (searchQuery.value) {
    const q = searchQuery.value.toLowerCase()
    items = items.filter(a => 
      a.clientName.toLowerCase().includes(q) || 
      a.title.toLowerCase().includes(q)
    )
  }

  return items
})

const formatDate = (dateStr) => format(new Date(dateStr), 'EEE, MMM d, yyyy')
const formatTimeRange = (start, end) => {
  return `${format(new Date(start), 'h:mm a')} - ${format(new Date(end), 'h:mm a')}`
}

const editBooking = (app) => {
  alert(`Edit functionality for: ${app.title}`)
}

const cancelBooking = (id) => {
  if (confirm('Are you sure you want to cancel this booking?')) {
    store.updateAppointment(id, { status: 'cancelled' })
  }
}
</script>
