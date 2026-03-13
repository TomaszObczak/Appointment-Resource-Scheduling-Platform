import { defineStore } from 'pinia'
import { mockAppointments, mockResources, mockStaff } from '../assets/data/mockData'

export const useSchedulingStore = defineStore('scheduling', {
  state: () => ({
    appointments: JSON.parse(localStorage.getItem('appointments')) || mockAppointments,
    resources: JSON.parse(localStorage.getItem('resources')) || mockResources,
    staff: JSON.parse(localStorage.getItem('staff')) || mockStaff,
    isNewAppointmentModalOpen: false,
    loading: false,
    error: null,
  }),

  getters: {
    getAppointmentById: (state) => (id) => state.appointments.find(a => a.id === id),
    getResourceById: (state) => (id) => state.resources.find(r => r.id === id),
    getStaffById: (state) => (id) => state.staff.find(s => s.id === id),
    
    totalAppointments: (state) => state.appointments.length,
    activeAppointments: (state) => state.appointments.filter(a => a.status === 'confirmed').length,
    pendingAppointments: (state) => state.appointments.filter(a => a.status === 'pending').length,
    
    resourceUtilization: (state) => {
      const busyResources = new Set(state.appointments.map(a => a.resourceId)).size
      return Math.round((busyResources / state.resources.length) * 100)
    },
    
    dailySchedule: (state) => (date) => {
      const targetDate = new Date(date).toDateString()
      return state.appointments.filter(a => new Date(a.start).toDateString() === targetDate)
    }
  },

  actions: {
    toggleNewAppointmentModal(isOpen) {
      this.isNewAppointmentModalOpen = isOpen !== undefined ? isOpen : !this.isNewAppointmentModalOpen
    },

    addAppointment(appointment) {
      const newApp = {
        ...appointment,
        id: Math.max(...this.appointments.map(a => a.id), 0) + 1,
        status: appointment.status || 'pending'
      }
      this.appointments.push(newApp)
      this.saveToLocalStorage('appointments', this.appointments)
    },

    updateAppointment(id, updates) {
      const index = this.appointments.findIndex(a => a.id === id)
      if (index !== -1) {
        this.appointments[index] = { ...this.appointments[index], ...updates }
        this.saveToLocalStorage('appointments', this.appointments)
      }
    },

    deleteAppointment(id) {
      this.appointments = this.appointments.filter(a => a.id !== id)
      this.saveToLocalStorage('appointments', this.appointments)
    },

    updateResourceStatus(id, status) {
      const index = this.resources.findIndex(r => r.id === id)
      if (index !== -1) {
        this.resources[index].status = status
        this.saveToLocalStorage('resources', this.resources)
      }
    },

    saveToLocalStorage(key, data) {
      localStorage.setItem(key, JSON.stringify(data))
    }
  }
})
