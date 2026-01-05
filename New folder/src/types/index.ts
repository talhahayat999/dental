// User & Authentication Types
export type UserRole = 'operator' | 'admin';

export interface User {
  id: string;
  role: UserRole;
  name: string;
}

export interface AuthState {
  isAuthenticated: boolean;
  user: User | null;
}

// Patient Types
export interface Patient {
  id: string;
  name: string;
  phone: string;
  age?: number | string;
  gender?: 'male' | 'female' | 'other';
  address?: string;
  medicalHistory?: string;
  createdAt: string;
}

export interface Payment {
  id: string;
  patientId: string;
  amount: number;
  date: string;
  treatment: string;
  status: 'paid' | 'pending' | 'cancelled';
}

// Appointment Types
export type AppointmentStatus = 'scheduled' | 'waiting' | 'in-treatment' | 'completed' | 'cancelled';

export interface Appointment {
  id: string;
  patientId: string;
  patientName: string;
  date: string;
  time: string;
  duration: number; // in minutes
  status: AppointmentStatus;
  treatment?: string;
  notes?: string;
  tokenNumber?: number;
  doctorId?: string;
}

// Queue Types
export interface QueueItem {
  id: string;
  patientId: string;
  patientName: string;
  phone: string;
  tokenNumber: number;
  status: 'waiting' | 'in-treatment' | 'completed' | 'cancelled';
  checkInTime: string;
  treatmentStartTime?: string;
  treatmentEndTime?: string;
  cancelledAt?: string;
  treatment: string;
  doctor: string;
  priority?: 'normal' | 'urgent';
  notes?: string;
}

// Treatment Types
export interface Treatment {
  id: string;
  name: string;
  description?: string;
  price: number;
  duration: number; // in minutes
  category: string;
}

// Billing Types
export interface BillItem {
  id: string;
  treatmentId: string;
  treatmentName: string;
  quantity: number;
  unitPrice: number;
  total: number;
}

export interface Bill {
  id: string;
  patientId: string;
  patientName: string;
  items: BillItem[];
  subtotal: number;
  discount: number;
  tax: number;
  total: number;
  amountPaid: number;
  dueAmount: number;
  status: 'pending' | 'partial' | 'paid';
  createdAt: string;
  paidAt?: string;
}

// Inventory Types
export interface InventoryItem {
  id: string;
  name: string;
  sku: string;
  quantity: number;
  minQuantity: number;
  purchaseRate: number;
  sellingRate?: number;
  supplierId?: string;
  expiryDate?: string;
  category: string;
  unit: string;
}

// Analytics Types
export interface DashboardStats {
  totalPatients: number;
  todayAppointments: number;
  totalRevenue: number;
  totalExpenses: number;
  netProfit: number;
  outstandingDues: number;
  waitingPatients: number;
  inTreatment: number;
  completed: number;
}

// Time Slot Types
export interface TimeSlot {
  id: string;
  time: string;
  status: 'available' | 'booked' | 'in-treatment';
  appointment?: Appointment;
}
