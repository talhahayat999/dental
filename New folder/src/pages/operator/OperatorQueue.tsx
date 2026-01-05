'use client';

import React, { useState } from 'react';
import { 
  UserPlus, 
  Clock, 
  Activity, 
  CheckCircle, 
  Plus,
  RefreshCw,
  Filter,
  Search
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { QueueSection } from '@/components/dashboard/QueueSection';
import { QueueItem, Patient } from '@/types';
import { toast } from 'sonner';
import AddToQueueModal from '@/components/AddToQueueModal';

// Initial mock queue data
const initialQueueData: QueueItem[] = [
  { 
    id: '1', 
    patientId: 'p1', 
    patientName: 'Sarah Johnson', 
    phone: '+1 (555) 123-4567',
    tokenNumber: 1, 
    status: 'waiting', 
    checkInTime: new Date().toISOString(), 
    treatment: 'Root Canal',
    doctor: 'Dr. Smith',
    priority: 'normal'
  },
  { 
    id: '2', 
    patientId: 'p2', 
    patientName: 'Michael Chen', 
    phone: '+1 (555) 234-5678',
    tokenNumber: 2, 
    status: 'waiting', 
    checkInTime: new Date().toISOString(), 
    treatment: 'Teeth Cleaning',
    doctor: 'Dr. Johnson',
    priority: 'normal'
  },
  { 
    id: '3', 
    patientId: 'p3', 
    patientName: 'Emily Davis', 
    phone: '+1 (555) 345-6789',
    tokenNumber: 3, 
    status: 'in-treatment', 
    checkInTime: new Date().toISOString(), 
    treatment: 'Filling',
    doctor: 'Dr. Wilson',
    priority: 'urgent',
    treatmentStartTime: new Date().toISOString()
  },
  { 
    id: '4', 
    patientId: 'p4', 
    patientName: 'James Wilson', 
    phone: '+1 (555) 456-7890',
    tokenNumber: 4, 
    status: 'completed', 
    checkInTime: new Date().toISOString(), 
    treatment: 'Checkup',
    doctor: 'Dr. Brown',
    priority: 'normal',
    treatmentStartTime: new Date(Date.now() - 3600000).toISOString(),
    treatmentEndTime: new Date().toISOString()
  },
];

// Mock patients for adding to queue
const mockPatients: Patient[] = [
  { id: 'p1', name: 'Sarah Johnson', phone: '+1 (555) 123-4567', age: 32, gender: 'female', createdAt: '2023-05-15' },
  { id: 'p2', name: 'Michael Chen', phone: '+1 (555) 234-5678', age: 28, gender: 'male', createdAt: '2023-06-20' },
  { id: 'p3', name: 'Emily Davis', phone: '+1 (555) 345-6789', age: 45, gender: 'female', createdAt: '2022-11-10' },
  { id: 'p4', name: 'James Wilson', phone: '+1 (555) 456-7890', age: 38, gender: 'male', createdAt: '2023-08-05' },
  { id: 'p5', name: 'Maria Garcia', phone: '+1 (555) 567-8901', age: 29, gender: 'female', createdAt: '2023-03-15' },
  { id: 'p6', name: 'Robert Lee', phone: '+1 (555) 678-9012', age: 55, gender: 'male', createdAt: '2022-09-25' },
];

const treatments = [
  'General Checkup', 'Teeth Cleaning', 'Filling', 'Root Canal', 'X-Ray',
  'Consultation', 'Teeth Whitening', 'Extraction', 'Crown Fitting'
];

const doctors = ['Dr. Smith', 'Dr. Johnson', 'Dr. Wilson', 'Dr. Brown', 'Dr. Taylor'];

export default function OperatorQueue() {
  const [queueData, setQueueData] = useState<QueueItem[]>(initialQueueData);
  const [searchTerm, setSearchTerm] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [selectedDoctor, setSelectedDoctor] = useState('all');
  const [selectedTreatment, setSelectedTreatment] = useState('all');

  // Filter queue data
  const filteredQueueData = queueData.filter(item => {
    const matchesSearch = item.patientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.phone.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDoctor = selectedDoctor === 'all' || item.doctor === selectedDoctor;
    const matchesTreatment = selectedTreatment === 'all' || item.treatment === selectedTreatment;
    
    return matchesSearch && matchesDoctor && matchesTreatment;
  });

  const waitingPatients = filteredQueueData.filter(p => p.status === 'waiting');
  const inTreatmentPatients = filteredQueueData.filter(p => p.status === 'in-treatment');
  const completedPatients = filteredQueueData.filter(p => p.status === 'completed');

  // Handle queue actions
  const handleQueueAction = async (item: QueueItem, action: string) => {
    await new Promise(resolve => setTimeout(resolve, 300));
    
    setQueueData(prev => prev.map(p => {
      if (p.id === item.id) {
        const now = new Date().toISOString();
        
        if (action === 'start-treatment') {
          toast.success(`Started treatment for ${p.patientName}`);
          return { 
            ...p, 
            status: 'in-treatment' as const,
            treatmentStartTime: now
          };
        }
        
        if (action === 'complete') {
          toast.success(`Completed treatment for ${p.patientName}`);
          return { 
            ...p, 
            status: 'completed' as const,
            treatmentEndTime: now
          };
        }
        
        if (action === 'cancel') {
          toast.info(`Cancelled treatment for ${p.patientName}`);
          return { 
            ...p, 
            status: 'cancelled' as const,
            cancelledAt: now
          };
        }
      }
      return p;
    }));
  };

  // Handle add patient to queue
  const handleAddToQueue = async (data: {
    patientId: string;
    patientName: string;
    phone: string;
    treatment: string;
    doctor: string;
    priority: string;
    notes?: string;
  }) => {
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const nextTokenNumber = Math.max(...queueData.map(q => q.tokenNumber), 0) + 1;
    
    const newQueueItem: QueueItem = {
      id: `q${queueData.length + 1}`,
      patientId: data.patientId,
      patientName: data.patientName,
      phone: data.phone,
      tokenNumber: nextTokenNumber,
      status: 'waiting',
      checkInTime: new Date().toISOString(),
      treatment: data.treatment,
      doctor: data.doctor,
      priority: data.priority as 'normal' | 'urgent',
      notes: data.notes
    };
    
    setQueueData(prev => [...prev, newQueueItem]);
    toast.success(`${data.patientName} added to queue (Token #${nextTokenNumber})`);
    setShowAddModal(false);
  };

  // Handle transfer patient
  const handleTransferPatient = (item: QueueItem, newDoctor: string) => {
    setQueueData(prev => prev.map(p => {
      if (p.id === item.id) {
        toast.info(`Transferred ${p.patientName} to ${newDoctor}`);
        return { ...p, doctor: newDoctor };
      }
      return p;
    }));
  };

  // Handle remove from queue
  const handleRemoveFromQueue = (item: QueueItem) => {
    if (confirm(`Remove ${item.patientName} from queue?`)) {
      setQueueData(prev => prev.filter(p => p.id !== item.id));
      toast.info(`Removed ${item.patientName} from queue`);
    }
  };

  // Handle reset all waiting to completed (for end of day)
  const handleResetQueue = () => {
    if (confirm('Reset all completed patients? This will clear the completed list.')) {
      setQueueData(prev => prev.filter(p => p.status !== 'completed'));
      toast.info('Queue reset - completed patients cleared');
    }
  };

  // Handle clear filters
  const handleClearFilters = () => {
    setSearchTerm('');
    setSelectedDoctor('all');
    setSelectedTreatment('all');
  };

  // Handle start all waiting
  const handleStartAllWaiting = () => {
    if (waitingPatients.length === 0) {
      toast.warning('No waiting patients');
      return;
    }
    
    setQueueData(prev => prev.map(item => 
      item.status === 'waiting' 
        ? { ...item, status: 'in-treatment' as const, treatmentStartTime: new Date().toISOString() }
        : item
    ));
    toast.success(`Started treatment for ${waitingPatients.length} patients`);
  };

  // Handle complete all in-treatment
  const handleCompleteAllInTreatment = () => {
    if (inTreatmentPatients.length === 0) {
      toast.warning('No patients in treatment');
      return;
    }
    
    setQueueData(prev => prev.map(item => 
      item.status === 'in-treatment' 
        ? { ...item, status: 'completed' as const, treatmentEndTime: new Date().toISOString() }
        : item
    ));
    toast.success(`Completed treatment for ${inTreatmentPatients.length} patients`);
  };

  // Calculate wait time
  const calculateWaitTime = (checkInTime: string) => {
    const checkIn = new Date(checkInTime);
    const now = new Date();
    const diffMs = now.getTime() - checkIn.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    return diffMins;
  };

  // Get next token number
  const getNextTokenNumber = () => {
    return Math.max(...queueData.map(q => q.tokenNumber), 0) + 1;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Queue Management</h1>
          <p className="text-muted-foreground">
            Total in queue: {queueData.length} • Next token: #{getNextTokenNumber()}
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={handleResetQueue}>
            <RefreshCw className="w-4 h-4 mr-2" />
            Reset Queue
          </Button>
          <Button onClick={() => setShowAddModal(true)} className="gap-2">
            <UserPlus className="w-4 h-4" />
            Add to Queue
          </Button>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-2xl font-bold text-yellow-700">{waitingPatients.length}</div>
              <div className="text-sm text-yellow-600 font-medium">Waiting</div>
            </div>
            <Clock className="w-8 h-8 text-yellow-600" />
          </div>
        </div>
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-2xl font-bold text-blue-700">{inTreatmentPatients.length}</div>
              <div className="text-sm text-blue-600 font-medium">In Treatment</div>
            </div>
            <Activity className="w-8 h-8 text-blue-600" />
          </div>
        </div>
        <div className="bg-green-50 border border-green-200 rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-2xl font-bold text-green-700">{completedPatients.length}</div>
              <div className="text-sm text-green-600 font-medium">Completed</div>
            </div>
            <CheckCircle className="w-8 h-8 text-green-600" />
          </div>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="space-y-4">
        <div className="flex gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input 
              placeholder="Search by patient name or phone..." 
              className="pl-9"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <Button variant="outline" onClick={handleClearFilters}>
            <Filter className="w-4 h-4 mr-2" />
            Clear Filters
          </Button>
        </div>

        <div className="flex flex-wrap gap-3">
          <select
            value={selectedDoctor}
            onChange={(e) => setSelectedDoctor(e.target.value)}
            className="px-3 py-2 border rounded-lg"
          >
            <option value="all">All Doctors</option>
            {doctors.map(doctor => (
              <option key={doctor} value={doctor}>{doctor}</option>
            ))}
          </select>

          <select
            value={selectedTreatment}
            onChange={(e) => setSelectedTreatment(e.target.value)}
            className="px-3 py-2 border rounded-lg"
          >
            <option value="all">All Treatments</option>
            {treatments.map(treatment => (
              <option key={treatment} value={treatment}>{treatment}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="flex flex-wrap gap-2">
        <Button 
          variant="outline" 
          size="sm"
          onClick={handleStartAllWaiting}
          disabled={waitingPatients.length === 0}
        >
          <Plus className="w-4 h-4 mr-2" />
          Start All Waiting ({waitingPatients.length})
        </Button>
        <Button 
          variant="outline" 
          size="sm"
          onClick={handleCompleteAllInTreatment}
          disabled={inTreatmentPatients.length === 0}
        >
          <CheckCircle className="w-4 h-4 mr-2" />
          Complete All In Treatment ({inTreatmentPatients.length})
        </Button>
        <Button 
          variant="outline" 
          size="sm"
          onClick={() => toast.info(`Next token number: #${getNextTokenNumber()}`)}
        >
          Check Next Token
        </Button>
      </div>

      {/* Queue Sections */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <QueueSection
          title="Waiting"
          items={waitingPatients}
          status="waiting"
          onAction={handleQueueAction}
          onTransfer={handleTransferPatient}
          onRemove={handleRemoveFromQueue}
          doctors={doctors}
          calculateWaitTime={calculateWaitTime}
        />
        <QueueSection
          title="In Treatment"
          items={inTreatmentPatients}
          status="in-treatment"
          onAction={handleQueueAction}
          onTransfer={handleTransferPatient}
          doctors={doctors}
          calculateWaitTime={calculateWaitTime}
        />
        <QueueSection
          title="Completed"
          items={completedPatients}
          status="completed"
          onAction={handleQueueAction}
          calculateWaitTime={calculateWaitTime}
        />
      </div>

      {/* Recent Activity */}
      {queueData.length > 0 && (
        <div className="bg-white rounded-lg border p-4">
          <h3 className="font-semibold mb-3">Recent Queue Activity</h3>
          <div className="space-y-2 max-h-60 overflow-y-auto">
            {queueData.slice(0, 5).map(item => (
              <div key={item.id} className="flex items-center justify-between p-2 hover:bg-gray-50 rounded">
                <div className="flex items-center gap-3">
                  <div className={`w-2 h-2 rounded-full ${
                    item.status === 'waiting' ? 'bg-yellow-500' :
                    item.status === 'in-treatment' ? 'bg-blue-500' : 'bg-green-500'
                  }`} />
                  <div>
                    <div className="font-medium">{item.patientName}</div>
                    <div className="text-sm text-muted-foreground">
                      {item.treatment} • {item.doctor}
                    </div>
                  </div>
                </div>
                <div className="text-sm text-muted-foreground">
                  Token #{item.tokenNumber} • {calculateWaitTime(item.checkInTime)} min
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Add to Queue Modal */}
      {showAddModal && (
        <AddToQueueModal
          patients={mockPatients}
          treatments={treatments}
          doctors={doctors}
          onClose={() => setShowAddModal(false)}
          onSubmit={handleAddToQueue}
        />
      )}
    </div>
  );
}