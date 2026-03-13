<template>
  <Teleport to="body">
    <transition name="modal">
      <div v-if="store.isNewAppointmentModalOpen" class="fixed inset-0 z-[100] flex items-center justify-center p-4">
        <!-- Backdrop -->
        <div class="absolute inset-0 bg-slate-950/60 backdrop-blur-sm" @click="store.toggleNewAppointmentModal(false)"></div>
        
        <!-- Modal -->
        <div class="relative bg-white dark:bg-slate-900 rounded-[2rem] w-full max-w-xl shadow-2xl overflow-hidden border border-slate-200 dark:border-slate-800 animate-in zoom-in-95 duration-200">
          <div class="p-8 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-slate-50/50 dark:bg-slate-800/30">
            <div>
              <h3 class="text-2xl font-black tracking-tight">New Appointment</h3>
              <p class="text-xs text-slate-500 font-bold uppercase tracking-widest mt-1">Enterprise Scheduling System</p>
            </div>
            <button @click="store.toggleNewAppointmentModal(false)" class="p-2 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-xl transition-colors">
              <XIcon class="w-6 h-6" />
            </button>
          </div>

          <form @submit.prevent="handleSubmit" class="p-8 space-y-6">
            <div class="space-y-2">
              <label class="text-xs font-bold text-slate-500 uppercase tracking-widest">Appointment Title</label>
              <input 
                v-model="form.title" 
                type="text" 
                placeholder="e.g. Quarterly Review Meeting"
                class="w-full px-5 py-3.5 bg-slate-100 dark:bg-slate-800 border-none rounded-2xl text-sm font-medium focus:ring-2 focus:ring-primary-500/20 transition-all outline-none" 
                required 
              />
            </div>

            <div class="grid grid-cols-2 gap-6">
              <div class="space-y-2">
                <label class="text-xs font-bold text-slate-500 uppercase tracking-widest">Client Name</label>
                <input 
                  v-model="form.clientName" 
                  type="text" 
                  placeholder="Company or Individual"
                  class="w-full px-5 py-3.5 bg-slate-100 dark:bg-slate-800 border-none rounded-2xl text-sm font-medium focus:ring-2 focus:ring-primary-500/20 transition-all outline-none" 
                  required 
                />
              </div>
              <div class="space-y-2">
                <label class="text-xs font-bold text-slate-500 uppercase tracking-widest">Priority</label>
                <select v-model="form.type" class="w-full px-5 py-3.5 bg-slate-100 dark:bg-slate-800 border-none rounded-2xl text-sm font-medium focus:ring-2 focus:ring-primary-500/20 transition-all outline-none">
                  <option>High Priority</option>
                  <option>Standard</option>
                  <option>Internal</option>
                  <option>Technical</option>
                </select>
              </div>
            </div>

            <div class="grid grid-cols-2 gap-6">
              <div class="space-y-2">
                <label class="text-xs font-bold text-slate-500 uppercase tracking-widest">Start Time</label>
                <input v-model="form.start" type="datetime-local" class="w-full px-5 py-3.5 bg-slate-100 dark:bg-slate-800 border-none rounded-2xl text-sm font-medium focus:ring-2 focus:ring-primary-500/20 outline-none" required />
              </div>
              <div class="space-y-2">
                <label class="text-xs font-bold text-slate-500 uppercase tracking-widest">End Time</label>
                <input v-model="form.end" type="datetime-local" class="w-full px-5 py-3.5 bg-slate-100 dark:bg-slate-800 border-none rounded-2xl text-sm font-medium focus:ring-2 focus:ring-primary-500/20 outline-none" required />
              </div>
            </div>

            <div class="grid grid-cols-2 gap-6">
              <div class="space-y-2">
                <label class="text-xs font-bold text-slate-500 uppercase tracking-widest">Assign Staff</label>
                <select v-model="form.staffId" class="w-full px-5 py-3.5 bg-slate-100 dark:bg-slate-800 border-none rounded-2xl text-sm font-medium focus:ring-2 focus:ring-primary-500/20 outline-none">
                  <option v-for="s in store.staff" :key="s.id" :value="s.id">{{ s.name }}</option>
                </select>
              </div>
              <div class="space-y-2">
                <label class="text-xs font-bold text-slate-500 uppercase tracking-widest">Select Resource</label>
                <select v-model="form.resourceId" class="w-full px-5 py-3.5 bg-slate-100 dark:bg-slate-800 border-none rounded-2xl text-sm font-medium focus:ring-2 focus:ring-primary-500/20 outline-none">
                  <option v-for="r in store.resources" :key="r.id" :value="r.id">{{ r.name }}</option>
                </select>
              </div>
            </div>

            <div class="pt-6 flex items-center space-x-4">
              <button 
                type="button" 
                @click="store.toggleNewAppointmentModal(false)"
                class="flex-1 py-4 px-6 border border-slate-200 dark:border-slate-700 rounded-2xl text-sm font-bold hover:bg-slate-50 dark:hover:bg-slate-800 transition-all"
              >
                Cancel
              </button>
              <button 
                type="submit" 
                class="flex-[2] py-4 px-6 bg-primary-600 text-white rounded-2xl text-sm font-bold shadow-xl shadow-primary-500/30 hover:bg-primary-700 hover:scale-[1.02] active:scale-[0.98] transition-all"
              >
                Create Appointment
              </button>
            </div>
          </form>
        </div>
      </div>
    </transition>
  </Teleport>
</template>

<script setup>
import { reactive, watch } from 'vue'
import { XIcon } from 'lucide-vue-next'
import { useSchedulingStore } from '../../stores/useSchedulingStore'
import { useNotificationStore } from '../../stores/useNotificationStore'

const store = useSchedulingStore()
const notificationStore = useNotificationStore()

const initialForm = {
  title: '',
  clientName: '',
  type: 'Standard',
  start: '',
  end: '',
  staffId: store.staff[0]?.id || 1,
  resourceId: store.resources[0]?.id || 1,
  status: 'confirmed'
}

const form = reactive({ ...initialForm })

// Reset form when modal opens
watch(() => store.isNewAppointmentModalOpen, (isOpen) => {
  if (isOpen) {
    Object.assign(form, initialForm)
  }
})

const handleSubmit = () => {
  store.addAppointment({
    ...form,
    start: new Date(form.start).toISOString(),
    end: new Date(form.end).toISOString()
  })
  
  notificationStore.addNotification({
    title: 'Appointment Created',
    message: `${form.title} has been scheduled successfully.`,
    type: 'success'
  })
  
  store.toggleNewAppointmentModal(false)
}
</script>

<style scoped>
.modal-enter-active,
.modal-leave-active {
  transition: opacity 0.3s ease;
}

.modal-enter-from,
.modal-leave-to {
  opacity: 0;
}
</style>
