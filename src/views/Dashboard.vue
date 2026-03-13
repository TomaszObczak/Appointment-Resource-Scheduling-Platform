<template>
  <div class="space-y-8">
    <!-- Header -->
    <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
      <div>
        <h1 class="text-3xl font-extrabold tracking-tight">Executive Dashboard</h1>
        <p class="text-slate-500 dark:text-slate-400 mt-1">Welcome back. Here's what's happening today.</p>
      </div>
      <div class="flex items-center space-x-3">
        <button 
          @click="handleExport"
          class="px-4 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-bold shadow-sm hover:bg-slate-50 dark:hover:bg-slate-700 transition-all flex items-center space-x-2"
        >
          <DownloadIcon class="w-4 h-4" />
          <span>Export Report</span>
        </button>
        <button 
          @click="store.toggleNewAppointmentModal(true)"
          class="px-4 py-2 bg-primary-600 text-white rounded-xl text-sm font-bold shadow-lg shadow-primary-500/20 hover:bg-primary-700 transition-all flex items-center space-x-2"
        >
          <PlusIcon class="w-4 h-4" />
          <span>New Appointment</span>
        </button>
      </div>
    </div>

    <!-- Stats Grid -->
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      <div v-for="stat in stats" :key="stat.label" class="p-6 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md transition-all group">
        <div class="flex items-center justify-between mb-4">
          <div :class="`p-3 rounded-xl bg-${stat.color}-50 dark:bg-${stat.color}-900/20 text-${stat.color}-600 dark:text-${stat.color}-400 group-hover:scale-110 transition-transform`">
            <component :is="stat.icon" class="w-6 h-6" />
          </div>
          <span class="text-xs font-bold text-emerald-500 flex items-center">
            <TrendingUpIcon class="w-3 h-3 mr-1" />
            {{ stat.trend }}
          </span>
        </div>
        <p class="text-sm font-medium text-slate-500 dark:text-slate-400">{{ stat.label }}</p>
        <h3 class="text-2xl font-bold mt-1">{{ stat.value }}</h3>
      </div>
    </div>

    <!-- Charts Section -->
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <!-- Main Activity Chart -->
      <div class="lg:col-span-2 p-6 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm">
        <div class="flex items-center justify-between mb-8">
          <div>
            <h3 class="font-bold text-lg">Appointment Trends</h3>
            <p class="text-xs text-slate-500">Weekly scheduling volume analysis</p>
          </div>
          <select 
            @change="handlePeriodChange"
            class="bg-slate-50 dark:bg-slate-800 border-none rounded-lg text-xs font-bold px-3 py-1.5 outline-none focus:ring-2 focus:ring-primary-500/20 transition-all cursor-pointer"
          >
            <option>Last 7 Days</option>
            <option>Last 30 Days</option>
          </select>
        </div>
        <div class="h-72">
          <Line :data="chartData" :options="chartOptions" />
        </div>
      </div>

      <!-- Resource Utilization -->
      <div class="p-6 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm">
        <h3 class="font-bold text-lg mb-6">Resource Allocation</h3>
        <div class="space-y-6">
          <div v-for="resource in resourceStats" :key="resource.name">
            <div class="flex justify-between mb-2">
              <span class="text-sm font-medium text-slate-700 dark:text-slate-300">{{ resource.name }}</span>
              <span class="text-sm font-bold text-primary-500">{{ resource.usage }}%</span>
            </div>
            <div class="w-full bg-slate-100 dark:bg-slate-800 h-2 rounded-full overflow-hidden">
              <div 
                class="bg-primary-500 h-full rounded-full transition-all duration-1000"
                :style="{ width: `${resource.usage}%` }"
              ></div>
            </div>
          </div>
        </div>
        <div class="mt-10 p-4 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-dashed border-slate-200 dark:border-slate-700">
          <div class="flex items-center space-x-3">
            <div class="w-10 h-10 rounded-full bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center">
              <ZapIcon class="w-5 h-5 text-primary-600" />
            </div>
            <div>
              <p class="text-xs font-bold">Optimization Tip</p>
              <p class="text-[10px] text-slate-500">Conference Room B is underutilized on Tuesdays.</p>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Recent Appointments -->
    <div class="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
      <div class="p-6 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
        <h3 class="font-bold text-lg">Upcoming Appointments</h3>
        <router-link to="/bookings" class="text-sm text-primary-500 font-bold hover:text-primary-600">View all</router-link>
      </div>
      <div class="overflow-x-auto">
        <table class="w-full text-left">
          <thead class="bg-slate-50 dark:bg-slate-800/50">
            <tr>
              <th class="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Client</th>
              <th class="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Service / Title</th>
              <th class="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Staff</th>
              <th class="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Time</th>
              <th class="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Status</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-100 dark:divide-slate-800">
            <tr v-for="app in store.appointments.slice(0, 5)" :key="app.id" class="hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors group">
              <td class="px-6 py-4">
                <div class="flex items-center space-x-3">
                  <div class="w-8 h-8 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center font-bold text-xs">
                    {{ app.clientName.charAt(0) }}
                  </div>
                  <span class="text-sm font-bold">{{ app.clientName }}</span>
                </div>
              </td>
              <td class="px-6 py-4 text-sm font-medium">{{ app.title }}</td>
              <td class="px-6 py-4">
                <div class="flex items-center space-x-2">
                  <img :src="store.getStaffById(app.staffId)?.avatar" class="w-6 h-6 rounded-full" />
                  <span class="text-xs">{{ store.getStaffById(app.staffId)?.name }}</span>
                </div>
              </td>
              <td class="px-6 py-4 text-sm text-slate-500">{{ formatTime(app.start) }}</td>
              <td class="px-6 py-4">
                <span 
                  class="px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider"
                  :class="{
                    'bg-emerald-100 text-emerald-600': app.status === 'confirmed',
                    'bg-amber-100 text-amber-600': app.status === 'pending',
                    'bg-slate-100 text-slate-600': app.status === 'completed',
                  }"
                >
                  {{ app.status }}
                </span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script setup>
import { 
  DownloadIcon, 
  PlusIcon, 
  CalendarIcon, 
  UsersIcon, 
  ClockIcon, 
  LayersIcon,
  TrendingUpIcon,
  ZapIcon
} from 'lucide-vue-next'
import { Line } from 'vue-chartjs'
import { 
  Chart as ChartJS, 
  CategoryScale, 
  LinearScale, 
  PointElement, 
  LineElement, 
  Title, 
  Tooltip, 
  Legend,
  Filler
} from 'chart.js'
import { useSchedulingStore } from '../stores/useSchedulingStore'
import { useNotificationStore } from '../stores/useNotificationStore'
import { format } from 'date-fns'

ChartJS.register(
  CategoryScale, 
  LinearScale, 
  PointElement, 
  LineElement, 
  Title, 
  Tooltip, 
  Legend,
  Filler
)

const store = useSchedulingStore()
const notificationStore = useNotificationStore()

const stats = [
  { label: 'Total Appointments', value: store.totalAppointments, trend: '+12%', icon: CalendarIcon, color: 'primary' },
  { label: 'Active Staff', value: store.staff.length, trend: '+5%', icon: UsersIcon, color: 'purple' },
  { label: 'Avg. Duration', value: '45m', trend: '-2%', icon: ClockIcon, color: 'amber' },
  { label: 'Resource Usage', value: `${store.resourceUtilization}%`, trend: '+8%', icon: LayersIcon, color: 'emerald' },
]

const resourceStats = [
  { name: 'Meeting Rooms', usage: 85 },
  { name: 'Specialist Staff', usage: 92 },
  { name: 'Technical Equipment', usage: 64 },
  { name: 'Support Services', usage: 48 },
]

const formatTime = (dateStr) => {
  return format(new Date(dateStr), 'MMM d, h:mm a')
}

const handleExport = () => {
  notificationStore.addNotification({
    title: 'Report Generated',
    message: 'Your monthly scheduling report is ready for download.',
    type: 'info'
  })
  alert('Exporting system report as CSV...')
}

const handlePeriodChange = () => {
  notificationStore.addNotification({
    title: 'Chart Updated',
    message: 'Displaying trends for the selected time range.',
    type: 'info'
  })
}

const chartData = {
  labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
  datasets: [
    {
      label: 'Bookings',
      data: [65, 59, 80, 81, 56, 40, 35],
      fill: true,
      borderColor: '#0ea5e9',
      backgroundColor: 'rgba(14, 165, 233, 0.1)',
      tension: 0.4,
      pointRadius: 4,
      pointBackgroundColor: '#0ea5e9',
    },
    {
      label: 'Cancellations',
      data: [12, 19, 10, 15, 8, 5, 4],
      fill: true,
      borderColor: '#f43f5e',
      backgroundColor: 'rgba(244, 63, 94, 0.05)',
      tension: 0.4,
      pointRadius: 0,
    }
  ],
}

const chartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      display: false,
    },
    tooltip: {
      mode: 'index',
      intersect: false,
      backgroundColor: '#1e293b',
      titleFont: { size: 12, weight: 'bold' },
      bodyFont: { size: 12 },
      padding: 12,
      cornerRadius: 8,
    }
  },
  scales: {
    y: {
      grid: {
        display: true,
        color: 'rgba(0,0,0,0.05)',
      },
      ticks: {
        font: { size: 10 },
      }
    },
    x: {
      grid: {
        display: false,
      },
      ticks: {
        font: { size: 10 },
      }
    }
  }
}
</script>
