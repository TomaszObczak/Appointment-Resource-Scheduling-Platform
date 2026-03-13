import { subDays, addDays, startOfToday, format, setHours, setMinutes } from 'date-fns'

const today = startOfToday()

export const mockStaff = [
  { id: 1, name: 'Dr. Sarah Wilson', role: 'Senior Consultant', avatar: 'https://i.pravatar.cc/150?u=sarah', specialty: 'Healthcare' },
  { id: 2, name: 'Michael Chen', role: 'Resource Manager', avatar: 'https://i.pravatar.cc/150?u=michael', specialty: 'Logistics' },
  { id: 3, name: 'Elena Rodriguez', role: 'Client Relations', avatar: 'https://i.pravatar.cc/150?u=elena', specialty: 'Advisory' },
  { id: 4, name: 'James Thompson', role: 'Technical Lead', avatar: 'https://i.pravatar.cc/150?u=james', specialty: 'IT Services' },
]

export const mockResources = [
  { id: 1, name: 'Conference Room A', type: 'Room', capacity: 12, status: 'available' },
  { id: 2, name: 'Executive Suite', type: 'Room', capacity: 4, status: 'available' },
  { id: 3, name: 'Mobile MRI Unit', type: 'Equipment', capacity: 1, status: 'maintenance' },
  { id: 4, name: 'Consultation Room 1', type: 'Room', capacity: 2, status: 'available' },
  { id: 5, name: 'Training Lab', type: 'Room', capacity: 20, status: 'available' },
]

export const mockAppointments = [
  {
    id: 1,
    title: 'Executive Board Meeting',
    start: setHours(setMinutes(today, 0), 9).toISOString(),
    end: setHours(setMinutes(today, 0), 11).toISOString(),
    staffId: 1,
    resourceId: 1,
    clientName: 'Global Tech Corp',
    status: 'confirmed',
    type: 'High Priority'
  },
  {
    id: 2,
    title: 'Resource Allocation Review',
    start: setHours(setMinutes(today, 30), 13).toISOString(),
    end: setHours(setMinutes(today, 0), 15).toISOString(),
    staffId: 2,
    resourceId: 2,
    clientName: 'Internal',
    status: 'pending',
    type: 'Internal'
  },
  {
    id: 3,
    title: 'Patient Consultation',
    start: setHours(setMinutes(addDays(today, 1), 0), 10).toISOString(),
    end: setHours(setMinutes(addDays(today, 1), 0), 11).toISOString(),
    staffId: 1,
    resourceId: 4,
    clientName: 'John Doe',
    status: 'confirmed',
    type: 'Consultation'
  },
  {
    id: 4,
    title: 'System Integration Workshop',
    start: setHours(setMinutes(subDays(today, 1), 0), 14).toISOString(),
    end: setHours(setMinutes(subDays(today, 1), 0), 17).toISOString(),
    staffId: 4,
    resourceId: 5,
    clientName: 'Nexus Systems',
    status: 'completed',
    type: 'Technical'
  }
]

export const mockNotifications = [
  { id: 1, title: 'New Booking', message: 'Global Tech Corp scheduled a Board Meeting.', time: '5m ago', type: 'info', read: false },
  { id: 2, title: 'Schedule Conflict', message: 'Resource "Mobile MRI Unit" is under maintenance.', time: '1h ago', type: 'warning', read: false },
  { id: 3, title: 'Appointment Confirmed', message: 'John Doe confirmed his consultation.', time: '2h ago', type: 'success', read: true },
]
