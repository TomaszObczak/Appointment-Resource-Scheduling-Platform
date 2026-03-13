<template>
  <div class="h-full flex flex-col space-y-6">
    <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
      <div>
        <h1 class="text-3xl font-extrabold tracking-tight">Scheduling Calendar</h1>
        <p class="text-slate-500 dark:text-slate-400 mt-1">Manage and view all organizational bookings.</p>
      </div>
      <div class="flex items-center space-x-3">
        <div class="flex bg-white dark:bg-slate-800 p-1 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm">
          <button 
            v-for="view in views" 
            :key="view.id"
            @click="changeView(view.id)"
            class="px-4 py-1.5 rounded-lg text-xs font-bold transition-all"
            :class="[
              currentView === view.id 
                ? 'bg-primary-600 text-white shadow-md' 
                : 'text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-700'
            ]"
          >
            {{ view.label }}
          </button>
        </div>
        <button 
          @click="store.toggleNewAppointmentModal(true)" 
          class="px-4 py-2 bg-primary-600 text-white rounded-xl text-sm font-bold shadow-lg shadow-primary-500/20 hover:bg-primary-700 transition-all flex items-center space-x-2"
        >
          <PlusIcon class="w-4 h-4" />
          <span>Add Event</span>
        </button>
      </div>
    </div>

    <div class="flex-1 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden flex">
      <!-- Calendar Sidebar -->
      <div class="w-64 border-r border-slate-100 dark:border-slate-800 p-6 hidden lg:block">
        <h3 class="text-xs font-bold text-slate-400 uppercase tracking-widest mb-6">Staff Filter</h3>
        <div class="space-y-4">
          <div v-for="staff in store.staff" :key="staff.id" class="flex items-center space-x-3">
            <input 
              type="checkbox" 
              :id="'staff-' + staff.id" 
              class="w-4 h-4 rounded border-slate-300 text-primary-600 focus:ring-primary-500"
              v-model="filters.staff"
              :value="staff.id"
            />
            <label :for="'staff-' + staff.id" class="flex items-center space-x-2 cursor-pointer">
              <img :src="staff.avatar" class="w-6 h-6 rounded-full" />
              <span class="text-sm font-medium">{{ staff.name }}</span>
            </label>
          </div>
        </div>

        <h3 class="text-xs font-bold text-slate-400 uppercase tracking-widest mt-10 mb-6">Resource Types</h3>
        <div class="space-y-4">
          <div v-for="type in ['Room', 'Equipment', 'Service']" :key="type" class="flex items-center space-x-3">
            <input 
              type="checkbox" 
              :id="'type-' + type" 
              class="w-4 h-4 rounded border-slate-300 text-primary-600 focus:ring-primary-500"
              v-model="filters.types"
              :value="type"
            />
            <label :for="'type-' + type" class="text-sm font-medium cursor-pointer">{{ type }}</label>
          </div>
        </div>
      </div>

      <!-- Main Calendar -->
      <div class="flex-1 p-6 calendar-container relative">
        <FullCalendar 
          ref="fullCalendar"
          :options="calendarOptions" 
        />
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted } from 'vue'
import FullCalendar from '@fullcalendar/vue3'
import dayGridPlugin from '@fullcalendar/daygrid'
import timeGridPlugin from '@fullcalendar/timegrid'
import interactionPlugin from '@fullcalendar/interaction'
import { PlusIcon, XIcon, FilterIcon } from 'lucide-vue-next'
import { useSchedulingStore } from '../stores/useSchedulingStore'
import { format } from 'date-fns'

const store = useSchedulingStore()
const fullCalendar = ref(null)
const currentView = ref('timeGridWeek')

const views = [
  { id: 'dayGridMonth', label: 'Month' },
  { id: 'timeGridWeek', label: 'Week' },
  { id: 'timeGridDay', label: 'Day' },
]

const filters = reactive({
  staff: store.staff.map(s => s.id),
  types: ['Room', 'Equipment', 'Service']
})

const calendarOptions = computed(() => ({
  plugins: [dayGridPlugin, timeGridPlugin, interactionPlugin],
  initialView: currentView.value,
  headerToolbar: {
    left: 'prev,next today',
    center: 'title',
    right: ''
  },
  events: store.appointments
    .filter(app => {
      const matchesStaff = filters.staff.includes(app.staffId)
      const resource = store.getResourceById(app.resourceId)
      const matchesType = resource && filters.types.includes(resource.type)
      return matchesStaff && matchesType
    })
    .map(app => ({
      id: app.id,
      title: app.title,
      start: app.start,
      end: app.end,
      backgroundColor: app.status === 'confirmed' ? '#0ea5e9' : '#f59e0b',
      borderColor: 'transparent',
      extendedProps: { ...app }
    })),
  editable: true,
  selectable: true,
  selectMirror: true,
  dayMaxEvents: true,
  height: '100%',
  eventClick: (info) => {
    alert(`Appointment: ${info.event.title}\nClient: ${info.event.extendedProps.clientName}`)
  },
  eventDrop: (info) => {
    store.updateAppointment(parseInt(info.event.id), {
      start: info.event.startStr,
      end: info.event.endStr
    })
  },
  eventResize: (info) => {
    store.updateAppointment(parseInt(info.event.id), {
      start: info.event.startStr,
      end: info.event.endStr
    })
  }
}))

const changeView = (viewId) => {
  currentView.value = viewId
  const api = fullCalendar.value.getApi()
  api.changeView(viewId)
}

onMounted(() => {
  // Ensure calendar is responsive
  window.addEventListener('resize', () => {
    if (fullCalendar.value) {
      fullCalendar.value.getApi().updateSize()
    }
  })
})
</script>

<style>
@reference "tailwindcss";

.fc .fc-toolbar {
  @apply mb-8;
}

.fc .fc-scrollgrid {
  @apply border-slate-100 dark:border-slate-800 rounded-xl overflow-hidden;
}

.fc .fc-timegrid-slot {
  @apply h-12 border-slate-50 dark:border-slate-800/50;
}

.fc .fc-timegrid-slot-label {
  @apply text-[10px] text-slate-400 font-medium;
}

.fc-theme-standard td, .fc-theme-standard th {
  @apply border-slate-100 dark:border-slate-800;
}

.fc .fc-event {
  @apply rounded-lg shadow-sm border-none p-1 cursor-pointer hover:scale-[1.02] transition-transform;
}

.fc .fc-event-title {
  @apply font-bold text-[10px] px-1;
}

.fc .fc-event-time {
  @apply text-[9px] opacity-80 px-1;
}

.fc-day-today {
  background-color: color-mix(in srgb, var(--color-primary-50) 30%, transparent) !important;
}

.dark .fc-day-today {
  background-color: color-mix(in srgb, var(--color-primary-900) 10%, transparent) !important;
}
</style>
