<template>
  <div class="space-y-8">
    <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
      <div>
        <h1 class="text-3xl font-extrabold tracking-tight">Reservation Analytics</h1>
        <p class="text-slate-500 dark:text-slate-400 mt-1">Detailed analysis of organizational scheduling performance.</p>
      </div>
      <div class="flex items-center space-x-3">
        <div class="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-1 flex items-center shadow-sm">
          <button 
            v-for="period in ['7D', '1M', '3M', 'YTD']" 
            :key="period"
            @click="activePeriod = period"
            class="px-4 py-1.5 rounded-lg text-xs font-bold transition-all"
            :class="[
              activePeriod === period 
                ? 'bg-primary-600 text-white shadow-md' 
                : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'
            ]"
          >
            {{ period }}
          </button>
        </div>
      </div>
    </div>

    <!-- Analytics Summary -->
    <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
      <div v-for="metric in metrics" :key="metric.label" class="p-8 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm group">
        <p class="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">{{ metric.label }}</p>
        <div class="flex items-end space-x-3">
          <h2 class="text-4xl font-extrabold">{{ metric.value }}</h2>
          <span :class="`text-sm font-bold flex items-center mb-1 text-${metric.color}-500`">
            <component :is="metric.trend > 0 ? ArrowUpRightIcon : ArrowDownRightIcon" class="w-4 h-4 mr-0.5" />
            {{ Math.abs(metric.trend) }}%
          </span>
        </div>
        <div class="mt-8 h-20">
          <Line :data="metric.chartData" :options="sparklineOptions" />
        </div>
      </div>
    </div>

    <!-- Detailed Charts Section -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <!-- Bookings by Resource Type -->
      <div class="p-8 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm">
        <div class="flex items-center justify-between mb-8">
          <h3 class="text-lg font-bold">Bookings by Resource Type</h3>
          <div 
            @click="handleChartMenu('Resource Type')"
            class="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg cursor-pointer transition-colors"
          >
            <MoreHorizontalIcon class="w-5 h-5 text-slate-400" />
          </div>
        </div>
        <div class="h-80">
          <Bar :data="barChartData" :options="barChartOptions" />
        </div>
      </div>

      <!-- Peak Scheduling Hours -->
      <div class="p-8 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm">
        <div class="flex items-center justify-between mb-8">
          <h3 class="text-lg font-bold">Peak Scheduling Hours</h3>
          <div 
            @click="handleChartMenu('Peak Hours')"
            class="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg cursor-pointer transition-colors"
          >
            <MoreHorizontalIcon class="w-5 h-5 text-slate-400" />
          </div>
        </div>
        <div class="h-80">
          <Line :data="peakHoursData" :options="peakHoursOptions" />
        </div>
      </div>
    </div>

    <!-- Staff Performance -->
    <div class="p-8 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm">
      <h3 class="text-lg font-bold mb-8">Staff Utilization Performance</h3>
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div v-for="staff in store.staff" :key="staff.id" class="p-6 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-slate-100 dark:border-slate-800 transition-all hover:border-primary-500/30">
          <div class="flex items-center space-x-4 mb-6">
            <img :src="staff.avatar" class="w-12 h-12 rounded-xl" />
            <div>
              <p class="text-sm font-bold">{{ staff.name }}</p>
              <p class="text-[10px] text-slate-500 font-medium">{{ staff.role }}</p>
            </div>
          </div>
          <div class="space-y-4">
            <div>
              <div class="flex justify-between text-[10px] font-bold uppercase mb-1">
                <span class="text-slate-400">Target Efficiency</span>
                <span class="text-primary-500">{{ Math.floor(Math.random() * 20) + 75 }}%</span>
              </div>
              <div class="h-1.5 w-full bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                <div class="h-full bg-primary-500 rounded-full" :style="{ width: '82%' }"></div>
              </div>
            </div>
            <div class="flex items-center justify-between">
              <span class="text-[10px] font-bold text-slate-400 uppercase">Avg. Rating</span>
              <div class="flex items-center space-x-0.5">
                <StarIcon v-for="i in 5" :key="i" class="w-3 h-3" :class="i <= 4 ? 'text-amber-400 fill-amber-400' : 'text-slate-300 dark:text-slate-600'" />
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
  ArrowUpRightIcon, 
  ArrowDownRightIcon, 
  MoreHorizontalIcon,
  StarIcon 
} from 'lucide-vue-next'
import { Line, Bar } from 'vue-chartjs'
import { 
  Chart as ChartJS, 
  CategoryScale, 
  LinearScale, 
  PointElement, 
  LineElement, 
  BarElement,
  Title, 
  Tooltip, 
  Legend,
  Filler
} from 'chart.js'
import { useSchedulingStore } from '../stores/useSchedulingStore'
import { useNotificationStore } from '../stores/useNotificationStore'

ChartJS.register(
  CategoryScale, 
  LinearScale, 
  PointElement, 
  LineElement, 
  BarElement,
  Title, 
  Tooltip, 
  Legend,
  Filler
)

const store = useSchedulingStore()
const notificationStore = useNotificationStore()
const activePeriod = ref('1M')

const handleChartMenu = (chartName) => {
  alert(`Options for ${chartName} chart: Export Data, Print, View Details.`)
}

const sparklineOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: { legend: { display: false }, tooltip: { enabled: false } },
  scales: { x: { display: false }, y: { display: false } },
  elements: { point: { radius: 0 }, line: { borderCapStyle: 'round', borderJoinStyle: 'round' } }
}

const metrics = [
  { 
    label: 'Efficiency Rate', 
    value: '94.2%', 
    trend: 12.5, 
    color: 'emerald',
    chartData: {
      labels: Array(10).fill(''),
      datasets: [{ data: [65, 59, 80, 81, 56, 75, 80, 85, 90, 94], borderColor: '#10b981', tension: 0.4, fill: false }]
    }
  },
  { 
    label: 'Revenue Growth', 
    value: '$24.5k', 
    trend: 8.2, 
    color: 'blue',
    chartData: {
      labels: Array(10).fill(''),
      datasets: [{ data: [40, 45, 42, 50, 55, 52, 60, 65, 68, 70], borderColor: '#3b82f6', tension: 0.4, fill: false }]
    }
  },
  { 
    label: 'Cancellation Rate', 
    value: '4.8%', 
    trend: -2.4, 
    color: 'red',
    chartData: {
      labels: Array(10).fill(''),
      datasets: [{ data: [8, 7.5, 7, 6.8, 6.2, 5.8, 5.5, 5.2, 5.0, 4.8], borderColor: '#ef4444', tension: 0.4, fill: false }]
    }
  }
]

const barChartData = {
  labels: ['Consultation', 'Integration', 'Support', 'Maintenance', 'Internal', 'Planning'],
  datasets: [{
    label: 'Total Bookings',
    data: [120, 150, 80, 45, 60, 90],
    backgroundColor: '#0ea5e9',
    borderRadius: 8,
    maxBarThickness: 32,
  }]
}

const barChartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: { legend: { display: false } },
  scales: {
    y: { grid: { display: true, color: 'rgba(0,0,0,0.05)' }, border: { display: false } },
    x: { grid: { display: false }, border: { display: false } }
  }
}

const peakHoursData = {
  labels: ['8AM', '10AM', '12PM', '2PM', '4PM', '6PM', '8PM'],
  datasets: [{
    label: 'Booking Density',
    data: [30, 85, 45, 95, 80, 40, 20],
    borderColor: '#8b5cf6',
    backgroundColor: 'rgba(139, 92, 246, 0.1)',
    fill: true,
    tension: 0.4,
    pointRadius: 6,
    pointBackgroundColor: '#8b5cf6',
    pointBorderColor: '#fff',
    pointBorderWidth: 2
  }]
}

const peakHoursOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: { legend: { display: false } },
  scales: {
    y: { grid: { display: true, color: 'rgba(0,0,0,0.05)' }, border: { display: false } },
    x: { grid: { display: false }, border: { display: false } }
  }
}
</script>
