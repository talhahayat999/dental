import React from 'react';
import { CalendarWidget } from '@/components/dashboard/CalendarWidget';

export default function OperatorCalendar() {
  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold">Appointment Calendar</h1>
        <p className="text-muted-foreground">View and manage daily appointments</p>
      </div>
      <CalendarWidget />
    </div>
  );
}
