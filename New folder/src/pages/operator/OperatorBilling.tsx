import React from 'react';
import { Plus, Search, Filter, Receipt, DollarSign, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const demoBills = [
  { id: 'B001', patientName: 'Sarah Johnson', total: 450, paid: 450, status: 'paid', date: '2024-01-15' },
  { id: 'B002', patientName: 'Michael Chen', total: 320, paid: 200, status: 'partial', date: '2024-01-14' },
  { id: 'B003', patientName: 'Emily Davis', total: 180, paid: 0, status: 'pending', date: '2024-01-14' },
  { id: 'B004', patientName: 'James Wilson', total: 750, paid: 750, status: 'paid', date: '2024-01-13' },
];

const statusStyles = {
  paid: 'bg-success/10 text-success border-success/20',
  partial: 'bg-warning/10 text-warning border-warning/20',
  pending: 'bg-destructive/10 text-destructive border-destructive/20',
};

export default function OperatorBilling() {
  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Billing</h1>
          <p className="text-muted-foreground">Create and manage patient bills</p>
        </div>
        <Button className="gap-2">
          <Plus className="w-4 h-4" />
          New Bill
        </Button>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-lg bg-success/10">
                <DollarSign className="w-5 h-5 text-success" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Collected Today</p>
                <p className="text-2xl font-bold">$1,520</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-lg bg-warning/10">
                <Clock className="w-5 h-5 text-warning" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Pending</p>
                <p className="text-2xl font-bold">$680</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-lg bg-primary/10">
                <Receipt className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Bills Today</p>
                <p className="text-2xl font-bold">8</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="flex gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input placeholder="Search bills..." className="pl-9" />
        </div>
        <Button variant="outline" className="gap-2">
          <Filter className="w-4 h-4" />
          Filter
        </Button>
      </div>

      {/* Bills List */}
      <Card>
        <CardContent className="p-0">
          <div className="divide-y divide-border">
            {demoBills.map((bill) => (
              <div key={bill.id} className="p-4 flex items-center justify-between hover:bg-muted/30 transition-colors cursor-pointer">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Receipt className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium">{bill.patientName}</p>
                    <p className="text-sm text-muted-foreground">Bill #{bill.id} • {bill.date}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <p className="font-semibold">${bill.total}</p>
                    {bill.status === 'partial' && (
                      <p className="text-xs text-muted-foreground">Paid: ${bill.paid}</p>
                    )}
                  </div>
                  <Badge className={statusStyles[bill.status as keyof typeof statusStyles]}>
                    {bill.status}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
