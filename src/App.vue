<template>
  <div class="min-h-screen bg-slate-50 dark:bg-slate-950 font-sans text-slate-900 dark:text-slate-100 flex overflow-hidden">
    <!-- Sidebar -->
    <Sidebar :isOpen="isSidebarOpen" @toggleSidebar="isSidebarOpen = !isSidebarOpen" />

    <!-- Main Content -->
    <div class="flex-1 flex flex-col min-w-0 lg:ml-64 h-screen">
      <!-- Navbar -->
      <Navbar @toggleSidebar="isSidebarOpen = !isSidebarOpen" />

      <!-- Page Content -->
      <main class="flex-1 overflow-y-auto p-4 md:p-8">
        <router-view v-slot="{ Component }">
          <transition 
            name="fade" 
            mode="out-in"
          >
            <component :is="Component" />
          </transition>
        </router-view>
      </main>
    </div>

    <!-- Global Modals -->
    <NewAppointmentModal />
  </div>
</template>

<script setup>
import { ref } from 'vue'
import Sidebar from './components/layout/Sidebar.vue'
import Navbar from './components/layout/Navbar.vue'
import NewAppointmentModal from './components/ui/NewAppointmentModal.vue'

const isSidebarOpen = ref(true)
</script>

<style>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease, transform 0.3s ease;
}

.fade-enter-from {
  opacity: 0;
  transform: translateY(10px);
}

.fade-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}

/* Custom Scrollbar */
::-webkit-scrollbar {
  width: 6px;
  height: 6px;
}

::-webkit-scrollbar-track {
  background: transparent;
}

::-webkit-scrollbar-thumb {
  background: #cbd5e1;
  border-radius: 10px;
}

.dark ::-webkit-scrollbar-thumb {
  background: #334155;
}

::-webkit-scrollbar-thumb:hover {
  background: #94a3b8;
}

.dark ::-webkit-scrollbar-thumb:hover {
  background: #475569;
}
</style>
