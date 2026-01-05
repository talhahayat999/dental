import React from 'react';
import { Plus, Search, Filter, AlertTriangle, Package } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';

const demoInventory = [
  { id: '1', name: 'Composite Resin', sku: 'CR-001', quantity: 5, min: 20, category: 'Materials', expiry: '2024-06' },
  { id: '2', name: 'Dental Gloves (M)', sku: 'DG-002', quantity: 12, min: 50, category: 'Supplies', expiry: '2025-01' },
  { id: '3', name: 'Anesthetic Cartridges', sku: 'AC-003', quantity: 8, min: 30, category: 'Anesthetics', expiry: '2024-08' },
  { id: '4', name: 'Dental Mirrors', sku: 'DM-004', quantity: 45, min: 20, category: 'Instruments', expiry: null },
  { id: '5', name: 'Cotton Rolls', sku: 'CT-005', quantity: 200, min: 100, category: 'Supplies', expiry: '2025-03' },
];

export default function AdminInventory() {
  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Inventory Management</h1>
          <p className="text-muted-foreground">Track and manage clinic supplies</p>
        </div>
        <Button className="gap-2">
          <Plus className="w-4 h-4" />
          Add Item
        </Button>
      </div>

      <div className="flex gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input placeholder="Search inventory..." className="pl-9" />
        </div>
        <Button variant="outline" className="gap-2">
          <Filter className="w-4 h-4" />
          Filter
        </Button>
      </div>

      <Card>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border bg-muted/30">
                  <th className="text-left p-4 font-medium text-muted-foreground">Item</th>
                  <th className="text-left p-4 font-medium text-muted-foreground">SKU</th>
                  <th className="text-left p-4 font-medium text-muted-foreground">Category</th>
                  <th className="text-center p-4 font-medium text-muted-foreground">Quantity</th>
                  <th className="text-center p-4 font-medium text-muted-foreground">Status</th>
                  <th className="text-left p-4 font-medium text-muted-foreground">Expiry</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {demoInventory.map((item) => {
                  const isLow = item.quantity < item.min;
                  return (
                    <tr key={item.id} className="hover:bg-muted/30 transition-colors">
                      <td className="p-4">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                            <Package className="w-4 h-4 text-primary" />
                          </div>
                          <span className="font-medium">{item.name}</span>
                        </div>
                      </td>
                      <td className="p-4 text-muted-foreground">{item.sku}</td>
                      <td className="p-4">
                        <Badge variant="secondary">{item.category}</Badge>
                      </td>
                      <td className="p-4 text-center">
                        <span className={isLow ? 'text-destructive font-semibold' : ''}>
                          {item.quantity}
                        </span>
                        <span className="text-muted-foreground"> / {item.min}</span>
                      </td>
                      <td className="p-4 text-center">
                        {isLow ? (
                          <Badge className="bg-destructive/10 text-destructive border-destructive/20">
                            <AlertTriangle className="w-3 h-3 mr-1" />
                            Low Stock
                          </Badge>
                        ) : (
                          <Badge className="bg-success/10 text-success border-success/20">
                            In Stock
                          </Badge>
                        )}
                      </td>
                      <td className="p-4 text-muted-foreground">
                        {item.expiry || 'N/A'}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
