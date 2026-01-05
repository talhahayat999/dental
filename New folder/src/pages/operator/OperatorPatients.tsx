'use client';

import React, { useState } from 'react';
import { 
  UserPlus, 
  Search, 
  Edit, 
  Trash2, 
  DollarSign,
  Calendar,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Patient, Payment } from '@/types';
import { toast } from 'sonner';
import PatientDetailsModal from '@/components/modals/PatientDetailsModal';
import PatientFormModal from '@/components/modals/PatientFormModal';

// Initial mock patients data (simplified)
const initialPatients: Patient[] = [
  {
    id: '1',
    name: 'Sarah Johnson',
    phone: '+1 (555) 123-4567',
    age: 32,
    gender: 'female',
    address: '123 Main St, New York',
    medicalHistory: 'Allergic to penicillin',
    createdAt: '2023-05-15'
  },
  {
    id: '2',
    name: 'Michael Chen',
    phone: '+1 (555) 234-5678',
    age: 28,
    gender: 'male',
    address: '456 Oak Ave, San Francisco',
    medicalHistory: 'Asthma',
    createdAt: '2023-06-20'
  },
  {
    id: '3',
    name: 'Emily Davis',
    phone: '+1 (555) 345-6789',
    age: 45,
    gender: 'female',
    address: '789 Pine Rd, Chicago',
    medicalHistory: 'Hypertension',
    createdAt: '2022-11-10'
  },
];

// Mock payment data
const initialPayments: Payment[] = [
  { id: 'p1', patientId: '1', amount: 150, date: '2024-01-10', treatment: 'Checkup', status: 'paid' },
  { id: 'p2', patientId: '1', amount: 500, date: '2023-12-15', treatment: 'Root Canal', status: 'paid' },
  { id: 'p3', patientId: '2', amount: 200, date: '2024-01-12', treatment: 'Cleaning', status: 'paid' },
  { id: 'p4', patientId: '2', amount: 300, date: '2023-11-20', treatment: 'Filling', status: 'paid' },
  { id: 'p5', patientId: '3', amount: 100, date: '2024-01-05', treatment: 'Consultation', status: 'paid' },
];

export default function OperatorPatients() {
  const [patients, setPatients] = useState<Patient[]>(initialPatients);
  const [payments, setPayments] = useState<Payment[]>(initialPayments);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);
  const [showPatientForm, setShowPatientForm] = useState(false);
  const [showPatientDetails, setShowPatientDetails] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const patientsPerPage = 5;

  // Filter patients
  const filteredPatients = patients.filter(patient =>
    patient.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    patient.phone.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Pagination
  const indexOfLastPatient = currentPage * patientsPerPage;
  const indexOfFirstPatient = indexOfLastPatient - patientsPerPage;
  const currentPatients = filteredPatients.slice(indexOfFirstPatient, indexOfLastPatient);
  const totalPages = Math.ceil(filteredPatients.length / patientsPerPage);

  // Handle search
  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
    setCurrentPage(1);
  };

  // Handle add patient
  const handleAddPatient = () => {
    setSelectedPatient(null);
    setIsEditing(false);
    setShowPatientForm(true);
  };

  // Handle edit patient
  const handleEditPatient = (patient: Patient, e: React.MouseEvent) => {
    e.stopPropagation();
    setSelectedPatient(patient);
    setIsEditing(true);
    setShowPatientForm(true);
  };

  // Handle delete patient
  const handleDeletePatient = async (patient: Patient, e: React.MouseEvent) => {
    e.stopPropagation();
    if (confirm(`Delete patient ${patient.name}?`)) {
      await new Promise(resolve => setTimeout(resolve, 300));
      setPatients(prev => prev.filter(p => p.id !== patient.id));
      toast.success(`${patient.name} deleted`);
    }
  };

  // Handle save patient
  const handleSavePatient = async (patientData: Partial<Patient>) => {
    await new Promise(resolve => setTimeout(resolve, 500));
    
    if (isEditing && selectedPatient) {
      setPatients(prev => prev.map(p => 
        p.id === selectedPatient.id 
          ? { ...p, ...patientData }
          : p
      ));
      toast.success('Patient updated');
    } else {
      const newPatient: Patient = {
        id: String(patients.length + 1),
        ...patientData as Patient,
        createdAt: new Date().toISOString()
      };
      setPatients(prev => [...prev, newPatient]);
      toast.success('Patient added');
    }
    
    setShowPatientForm(false);
  };

  // Handle add payment
  const handleAddPayment = (patientId: string) => {
    const patient = patients.find(p => p.id === patientId);
    if (patient) {
      toast.info(`Add payment for ${patient.name}`);
      // In real app, open payment modal here
    }
  };

  // Handle double click for details
  const handlePatientDoubleClick = (patient: Patient) => {
    setSelectedPatient(patient);
    setShowPatientDetails(true);
  };

  // Get patient payments
  const getPatientPayments = (patientId: string) => {
    return payments.filter(payment => payment.patientId === patientId);
  };

  // Calculate total payments for patient
  const getTotalPaid = (patientId: string) => {
    return getPatientPayments(patientId)
      .filter(p => p.status === 'paid')
      .reduce((sum, payment) => sum + payment.amount, 0);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Patients</h1>
          <p className="text-muted-foreground">Total: {patients.length} patients</p>
        </div>
        <Button onClick={handleAddPatient} className="gap-2">
          <UserPlus className="w-4 h-4" />
          Add Patient
        </Button>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input 
          placeholder="Search by name or phone..." 
          className="pl-9"
          value={searchTerm}
          onChange={handleSearch}
        />
      </div>

      {/* Patients Table */}
      <div className="bg-white rounded-lg border overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50 border-b">
            <tr>
              <th className="text-left p-3 font-medium">Name</th>
              <th className="text-left p-3 font-medium">Phone</th>
              <th className="text-left p-3 font-medium">Age/Gender</th>
              <th className="text-left p-3 font-medium">Address</th>
              <th className="text-left p-3 font-medium">Total Paid</th>
              <th className="text-left p-3 font-medium">Actions</th>
            </tr>
          </thead>
          <tbody>
            {currentPatients.length === 0 ? (
              <tr>
                <td colSpan={6} className="text-center p-8 text-muted-foreground">
                  No patients found
                </td>
              </tr>
            ) : (
              currentPatients.map((patient) => (
                <tr 
                  key={patient.id}
                  className="border-b hover:bg-gray-50 cursor-pointer"
                  onDoubleClick={() => handlePatientDoubleClick(patient)}
                >
                  <td className="p-3">
                    <div className="font-medium">{patient.name}</div>
                    <div className="text-xs text-muted-foreground">
                      ID: {patient.id}
                    </div>
                  </td>
                  <td className="p-3">{patient.phone}</td>
                  <td className="p-3">
                    {patient.age} / {patient.gender}
                  </td>
                  <td className="p-3">
                    <div className="max-w-[200px] truncate" title={patient.address}>
                      {patient.address}
                    </div>
                  </td>
                  <td className="p-3">
                    <div className="flex items-center gap-2">
                      <DollarSign className="w-4 h-4 text-green-600" />
                      <span className="font-medium">${getTotalPaid(patient.id)}</span>
                    </div>
                  </td>
                  <td className="p-3">
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={(e) => handleEditPatient(patient, e)}
                        className="h-8 w-8 p-0"
                      >
                        <Edit className="w-3 h-3" />
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleAddPayment(patient.id)}
                        className="h-8 px-2"
                      >
                        <DollarSign className="w-3 h-3" />
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={(e) => handleDeletePatient(patient, e)}
                        className="h-8 w-8 p-0 text-red-600 border-red-200 hover:bg-red-50"
                      >
                        <Trash2 className="w-3 h-3" />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>

        {/* Pagination */}
        {filteredPatients.length > 0 && (
          <div className="flex items-center justify-between p-3 border-t">
            <div className="text-sm text-muted-foreground">
              Showing {indexOfFirstPatient + 1}-{Math.min(indexOfLastPatient, filteredPatients.length)} of {filteredPatients.length}
            </div>
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                disabled={currentPage === 1}
              >
                <ChevronLeft className="w-4 h-4" />
              </Button>
              <span className="flex items-center px-3 text-sm">
                Page {currentPage} of {totalPages}
              </span>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                disabled={currentPage === totalPages}
              >
                <ChevronRight className="w-4 h-4" />
              </Button>
            </div>
          </div>
        )}
      </div>

      {/* Patient Form Modal */}
      {showPatientForm && (
        <PatientFormModal
          patient={selectedPatient}
          isEditing={isEditing}
          onSave={handleSavePatient}
          onClose={() => setShowPatientForm(false)}
        />
      )}

      {/* Patient Details Modal */}
      {showPatientDetails && selectedPatient && (
        <PatientDetailsModal
          patient={selectedPatient}
          payments={getPatientPayments(selectedPatient.id)}
          onClose={() => setShowPatientDetails(false)}
        />
      )}
    </div>
  );
}