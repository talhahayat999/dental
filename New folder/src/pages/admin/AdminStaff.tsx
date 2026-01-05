import React from 'react';
import { Plus, Search, UserCog } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';

const demoStaff = [
  { id: '1', name: 'Dr. John Smith', role: 'Dentist', phone: '+1 234-567-8901', status: 'Active' },
  { id: '2', name: 'Dr. Sarah Williams', role: 'Orthodontist', phone: '+1 234-567-8902', status: 'Active' },
  { id: '3', name: 'Emily Brown', role: 'Dental Hygienist', phone: '+1 234-567-8903', status: 'Active' },
  { id: '4', name: 'Mike Johnson', role: 'Assistant', phone: '+1 234-567-8904', status: 'On Leave' },
];

export default function AdminStaff() {
  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Staff Management</h1>
          <p className="text-muted-foreground">Manage clinic staff and doctors</p>
        </div>
        <Button className="gap-2">
          <Plus className="w-4 h-4" />
          Add Staff
        </Button>
      </div>

      <div className="flex gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input placeholder="Search staff..." className="pl-9" />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {demoStaff.map((staff) => (
          <Card key={staff.id}>
            <CardContent className="p-4">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <UserCog className="w-6 h-6 text-primary" />
                </div>
                <div className="flex-1">
                  <p className="font-medium">{staff.name}</p>
                  <p className="text-sm text-muted-foreground">{staff.role}</p>
                  <p className="text-sm text-muted-foreground">{staff.phone}</p>
                </div>
                <Badge className={staff.status === 'Active' ? 'bg-success/10 text-success' : 'bg-warning/10 text-warning'}>
                  {staff.status}
                </Badge>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
