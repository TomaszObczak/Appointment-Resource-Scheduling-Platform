import { defineStore } from 'pinia'
import { mockNotifications } from '../assets/data/mockData'

export const useNotificationStore = defineStore('notifications', {
  state: () => ({
    notifications: JSON.parse(localStorage.getItem('notifications')) || mockNotifications,
    unreadCount: mockNotifications.filter(n => !n.read).length
  }),

  actions: {
    addNotification(notification) {
      const newNotif = {
        id: Date.now(),
        time: 'Just now',
        read: false,
        ...notification
      }
      this.notifications.unshift(newNotif)
      this.updateUnreadCount()
      this.save()
    },

    markAsRead(id) {
      const notif = this.notifications.find(n => n.id === id)
      if (notif) {
        notif.read = true
        this.updateUnreadCount()
        this.save()
      }
    },

    markAllAsRead() {
      this.notifications.forEach(n => n.read = true)
      this.updateUnreadCount()
      this.save()
    },

    updateUnreadCount() {
      this.unreadCount = this.notifications.filter(n => !n.read).length
    },

    save() {
      localStorage.setItem('notifications', JSON.stringify(this.notifications))
    }
  }
})
