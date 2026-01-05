'use client';

import React, { useState } from 'react';
import { Users, Calendar, Clock, CheckCircle2, UserPlus, Activity } from 'lucide-react';
import { StatCard } from '@/components/dashboard/StatCard';
import { QueueSection } from '@/components/dashboard/QueueSection';
import { CalendarWidget } from '@/components/dashboard/CalendarWidget';
import { Button } from '@/components/ui/button';
import { QueueItem } from '@/types';
import { toast } from 'sonner';

// Demo queue data
const initialQueueData: QueueItem[] = [
  { 
    id: '1', 
    patientId: 'p1', 
    patientName: 'Sarah Johnson', 
    tokenNumber: 1, 
    status: 'waiting', 
    checkInTime: '2024-01-15T09:15:00', 
    treatment: 'Root Canal',
    doctor: 'Dr. Smith',
    phone: '+1234567890'
  },
  { 
    id: '2', 
    patientId: 'p2', 
    patientName: 'Michael Chen', 
    tokenNumber: 2, 
    status: 'waiting', 
    checkInTime: '2024-01-15T09:30:00', 
    treatment: 'Teeth Cleaning',
    doctor: 'Dr. Johnson',
    phone: '+1234567891'
  },
  { 
    id: '3', 
    patientId: 'p3', 
    patientName: 'Emily Davis', 
    tokenNumber: 3, 
    status: 'in-treatment', 
    checkInTime: '2024-01-15T09:00:00', 
    treatment: 'Filling',
    doctor: 'Dr. Wilson',
    phone: '+1234567892',
    treatmentStartTime: '2024-01-15T09:30:00'
  },
  { 
    id: '4', 
    patientId: 'p4', 
    patientName: 'James Wilson', 
    tokenNumber: 4, 
    status: 'completed', 
    checkInTime: '2024-01-15T08:30:00', 
    treatment: 'Checkup',
    doctor: 'Dr. Brown',
    phone: '+1234567893',
    treatmentStartTime: '2024-01-15T09:00:00',
    treatmentEndTime: '2024-01-15T09:30:00'
  },
  { 
    id: '5', 
    patientId: 'p5', 
    patientName: 'Maria Garcia', 
    tokenNumber: 5, 
    status: 'completed', 
    checkInTime: '2024-01-15T08:00:00', 
    treatment: 'X-Ray',
    doctor: 'Dr. Taylor',
    phone: '+1234567894',
    treatmentStartTime: '2024-01-15T08:30:00',
    treatmentEndTime: '2024-01-15T09:00:00'
  },
];

const doctors = ['Dr. Smith', 'Dr. Johnson', 'Dr. Wilson', 'Dr. Brown', 'Dr. Taylor'];
const treatments = [
  'General Checkup', 
  'Teeth Cleaning', 
  'Filling', 
  'Root Canal', 
  'X-Ray', 
  'Consultation',
  'Teeth Whitening',
  'Extraction',
  'Crown Fitting'
];

export default function OperatorDashboard() {
  const [queueData, setQueueData] = useState<QueueItem[]>(initialQueueData);
  const [isLoading, setIsLoading] = useState(false);

  const waitingPatients = queueData.filter(p => p.status === 'waiting');
  const inTreatmentPatients = queueData.filter(p => p.status === 'in-treatment');
  const completedPatients = queueData.filter(p => p.status === 'completed');

  const handleQueueAction = async (item: QueueItem, action: string) => {
    setIsLoading(true);
    
    // Simulate API delay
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
          toast.info(`Cancelled ${p.patientName}'s treatment`);
          return { 
            ...p, 
            status: 'cancelled' as const,
            cancelledAt: now
          };
        }
      }
      return p;
    }));
    
    setIsLoading(false);
  };

  const handleAddPatient = () => {
    // Generate new patient data
    const newTokenNumber = queueData.length + 1;
    const names = ['Alex Turner', 'Sophia Martinez', 'David Kim', 'Emma Wilson', 'Raj Patel'];
    const randomName = names[Math.floor(Math.random() * names.length)];
    const randomDoctor = doctors[Math.floor(Math.random() * doctors.length)];
    const randomTreatment = treatments[Math.floor(Math.random() * treatments.length)];
    
    const newQueueItem: QueueItem = {
      id: `q${queueData.length + 1}`,
      patientId: `p${queueData.length + 1}`,
      patientName: randomName,
      phone: '+1' + Math.floor(Math.random() * 900000000 + 100000000),
      tokenNumber: newTokenNumber,
      status: 'waiting',
      checkInTime: new Date().toISOString(),
      treatment: randomTreatment,
      doctor: randomDoctor
    };
    
    setQueueData(prev => [...prev, newQueueItem]);
    toast.success(`Patient ${randomName} added to queue`);
  };

  const handleAddAppointment = () => {
    toast.info('New appointment feature will be added soon');
  };

  const handleTransferPatient = (item: QueueItem, newDoctor: string) => {
    setQueueData(prev => prev.map(p => {
      if (p.id === item.id) {
        toast.info(`Transferred ${p.patientName} to ${newDoctor}`);
        return { ...p, doctor: newDoctor };
      }
      return p;
    }));
  };

  const handleRemoveFromQueue = (item: QueueItem) => {
    if (confirm(`Are you sure you want to remove ${item.patientName} from the queue?`)) {
      setQueueData(prev => prev.filter(p => p.id !== item.id));
      toast.info(`Removed ${item.patientName} from queue`);
    }
  };

  const getNextTokenNumber = () => {
    const maxToken = queueData.reduce((max, item) => 
      item.tokenNumber > max ? item.tokenNumber : max, 0
    );
    return maxToken + 1;
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-bold">Operator Dashboard</h1>
            <span className="px-2 py-1 text-xs font-medium bg-blue-100 text-blue-800 rounded-full">
              Mock Data
            </span>
          </div>
          <p className="text-muted-foreground">Manage appointments and patient queue</p>
          <p className="text-sm text-muted-foreground mt-1">
            Current time: {new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Button 
            variant="outline" 
            className="gap-2"
            onClick={handleAddPatient}
            disabled={isLoading}
          >
            <UserPlus className="w-4 h-4" />
            Add Demo Patient
          </Button>
          <Button 
            className="gap-2 bg-gradient-to-r from-blue-600 to-blue-700"
            onClick={handleAddAppointment}
            disabled={isLoading}
          >
            <Calendar className="w-4 h-4" />
            New Appointment
          </Button>
        </div>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Waiting Patients"
          value={waitingPatients.length}
          subtitle="In queue"
          icon={Clock}
          variant="warning"
          trend={waitingPatients.length > 2 ? "high" : "low"}
        />
        <StatCard
          title="In Treatment"
          value={inTreatmentPatients.length}
          subtitle="Currently being treated"
          icon={Activity}
          variant="primary"
        />
        <StatCard
          title="Completed Today"
          value={completedPatients.length}
          subtitle="Finished appointments"
          icon={CheckCircle2}
          variant="success"
          trend={completedPatients.length > 3 ? "high" : "low"}
        />
        <StatCard
          title="Today's Appointments"
          value={12}
          subtitle="Scheduled for today"
          icon={Calendar}
          variant="info"
        />
      </div>

      {/* Quick Actions Bar */}
      <div className="flex flex-wrap gap-2 p-3 bg-gray-50 rounded-lg">
        <Button 
          variant="outline" 
          size="sm"
          onClick={() => {
            const nextToken = getNextTokenNumber();
            toast.info(`Next token number: ${nextToken}`);
          }}
        >
          Check Next Token
        </Button>
        <Button 
          variant="outline" 
          size="sm"
          onClick={() => {
            setQueueData(prev => prev.map(item => 
              item.status === 'waiting' 
                ? { ...item, status: 'in-treatment' as const, treatmentStartTime: new Date().toISOString() }
                : item
            ));
            toast.success("Started treatment for all waiting patients");
          }}
        >
          Start All Waiting
        </Button>
        <Button 
          variant="outline" 
          size="sm"
          onClick={() => {
            if (waitingPatients.length === 0) {
              toast.warning("No waiting patients");
              return;
            }
            handleQueueAction(waitingPatients[0], 'start-treatment');
          }}
        >
          Start Next Patient
        </Button>
        <Button 
          variant="outline" 
          size="sm"
          onClick={() => {
            setQueueData(initialQueueData);
            toast.info("Reset to initial demo data");
          }}
        >
          Reset Demo Data
        </Button>
      </div>

      {/* Calendar Widget */}
      {/* <CalendarWidget /> */}

      {/* Queue Management */}
      <div>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4 gap-3">
          <h2 className="text-lg font-semibold">Patient Queue</h2>
          <div className="flex items-center gap-4">
            <div className="text-sm text-muted-foreground">
              Total in queue: <span className="font-semibold">{queueData.length}</span>
            </div>
            <div className="flex gap-1">
              <span className="w-3 h-3 rounded-full bg-yellow-500"></span>
              <span className="text-xs">Waiting ({waitingPatients.length})</span>
              <span className="w-3 h-3 rounded-full bg-blue-500 ml-2"></span>
              <span className="text-xs">In Treatment ({inTreatmentPatients.length})</span>
              <span className="w-3 h-3 rounded-full bg-green-500 ml-2"></span>
              <span className="text-xs">Completed ({completedPatients.length})</span>
            </div>
          </div>
        </div>
        
        {queueData.length === 0 ? (
          <div className="text-center py-12 border-2 border-dashed border-gray-200 rounded-lg">
            <Users className="w-12 h-12 text-gray-300 mx-auto mb-3" />
            <p className="text-gray-500">No patients in queue</p>
            <p className="text-sm text-gray-400 mt-1">Click "Add Demo Patient" to add patients</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            <QueueSection
              title="Waiting"
              items={waitingPatients}
              status="waiting"
              onAction={handleQueueAction}
              onTransfer={handleTransferPatient}
              onRemove={handleRemoveFromQueue}
              doctors={doctors}
              isLoading={isLoading}
            />
            <QueueSection
              title="In Treatment"
              items={inTreatmentPatients}
              status="in-treatment"
              onAction={handleQueueAction}
              onTransfer={handleTransferPatient}
              doctors={doctors}
              isLoading={isLoading}
            />
            <QueueSection
              title="Completed"
              items={completedPatients}
              status="completed"
              onAction={handleQueueAction}
            />
          </div>
        )}
      </div>

      {/* Demo Info Card */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <div className="flex items-start gap-3">
          <div className="p-2 bg-blue-100 rounded-lg">
            <Users className="w-5 h-5 text-blue-600" />
          </div>
          <div>
            <h3 className="font-semibold text-blue-800">Demo Mode Active</h3>
            <p className="text-sm text-blue-700 mt-1">
              This dashboard is using mock data. All changes are temporary and will reset on page refresh.
            </p>
            <div className="flex flex-wrap gap-2 mt-2">
              <Button 
                variant="outline" 
                size="sm"
                className="text-xs border-blue-300 text-blue-700 hover:bg-blue-100"
                onClick={handleAddPatient}
              >
                Add Random Patient
              </Button>
              <Button 
                variant="outline" 
                size="sm"
                className="text-xs border-blue-300 text-blue-700 hover:bg-blue-100"
                onClick={() => {
                  if (queueData.length > 0) {
                    const randomPatient = queueData[Math.floor(Math.random() * queueData.length)];
                    handleQueueAction(randomPatient, 'complete');
                  }
                }}
              >
                Complete Random Treatment
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}