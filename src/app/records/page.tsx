"use client"

import { useState } from 'react';
import { useFinanceStore } from '@/hooks/use-finance-store';
import Navbar from '@/components/layout/Navbar';
import RecordForm from '@/components/records/RecordForm';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogTrigger 
} from '@/components/ui/dialog';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Plus, Search, Filter, Edit2, Trash2, Calendar, FolderOpen, ArrowUpDown } from 'lucide-react';
import { FinancialRecord } from '@/lib/types';
import { formatCurrency } from '@/lib/utils';

export default function RecordsPage() {
  const { records, currentUserRole, addRecord, updateRecord, deleteRecord } = useFinanceStore();
  const [searchTerm, setSearchTerm] = useState('');
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingRecord, setEditingRecord] = useState<FinancialRecord | null>(null);

  const canEdit = currentUserRole === 'Admin';

  const filteredRecords = records.filter(r => 
    r.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (r.notes && r.notes.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const handleCreate = (data: any) => {
    addRecord(data);
    setIsDialogOpen(false);
  };

  const handleUpdate = (data: any) => {
    if (editingRecord) {
      updateRecord(editingRecord.id, data);
      setEditingRecord(null);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-headline font-black tracking-tight text-primary">Financial Records</h1>
          
          {canEdit && (
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
              <DialogTrigger asChild>
                <Button className="gap-2 shadow-md rounded-xl">
                  <Plus className="h-4 w-4" />
                  Add Record
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-md">
                <DialogHeader>
                  <DialogTitle>New Transaction</DialogTitle>
                </DialogHeader>
                <RecordForm onSubmit={handleCreate} onCancel={() => setIsDialogOpen(false)} />
              </DialogContent>
            </Dialog>
          )}
        </div>

        <Card className="border-2 shadow-sm">
          <CardHeader className="pb-3 border-b">
            <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
              <div className="relative w-full md:w-96">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input 
                  placeholder="Search records..." 
                  className="pl-9 bg-slate-50 border-slate-200"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <div className="flex gap-2 w-full md:w-auto">
                <Button variant="outline" size="sm" className="gap-2 rounded-lg grow md:grow-0">
                  <Filter className="h-4 w-4" /> Filter
                </Button>
                <Button variant="outline" size="sm" className="gap-2 rounded-lg grow md:grow-0">
                  <ArrowUpDown className="h-4 w-4" /> Sort
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader className="bg-slate-50/50">
                <TableRow>
                  <TableHead className="w-40 font-bold uppercase text-[10px] tracking-widest text-muted-foreground">
                    <div className="flex items-center gap-2"><Calendar className="h-3 w-3" /> Date</div>
                  </TableHead>
                  <TableHead className="font-bold uppercase text-[10px] tracking-widest text-muted-foreground">
                    <div className="flex items-center gap-2"><FolderOpen className="h-3 w-3" /> Category</div>
                  </TableHead>
                  <TableHead className="font-bold uppercase text-[10px] tracking-widest text-muted-foreground">Type</TableHead>
                  <TableHead className="text-right font-bold uppercase text-[10px] tracking-widest text-muted-foreground">Amount</TableHead>
                  {canEdit && <TableHead className="w-20"></TableHead>}
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredRecords.length > 0 ? filteredRecords.map((r) => (
                  <TableRow key={r.id} className="group hover:bg-slate-50/80 transition-colors">
                    <TableCell className="font-medium text-slate-600">{r.date}</TableCell>
                    <TableCell>
                      <div className="flex flex-col">
                        <span className="font-bold text-slate-800">{r.category}</span>
                        {r.notes && <span className="text-xs text-muted-foreground line-clamp-1">{r.notes}</span>}
                      </div>
                    </TableCell>
                    <TableCell>
                      <span className={`text-[10px] font-black px-2 py-0.5 rounded-full uppercase ${
                        r.type === 'income' ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'
                      }`}>
                        {r.type}
                      </span>
                    </TableCell>
                    <TableCell className={`text-right font-black text-base ${
                      r.type === 'income' ? 'text-emerald-600' : 'text-rose-600'
                    }`}>
                      {r.type === 'income' ? '+' : '-'}{formatCurrency(r.amount)}
                    </TableCell>
                    {canEdit && (
                      <TableCell>
                        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                          <Button 
                            variant="ghost" 
                            size="icon" 
                            className="h-8 w-8 text-primary hover:bg-primary/10"
                            onClick={() => setEditingRecord(r)}
                          >
                            <Edit2 className="h-3.5 w-3.5" />
                          </Button>
                          <Button 
                            variant="ghost" 
                            size="icon" 
                            className="h-8 w-8 text-destructive hover:bg-destructive/10"
                            onClick={() => deleteRecord(r.id)}
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </Button>
                        </div>
                      </TableCell>
                    )}
                  </TableRow>
                )) : (
                  <TableRow>
                    <TableCell colSpan={canEdit ? 5 : 4} className="text-center py-12 text-muted-foreground italic">
                      No matching records found.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </main>

      <Dialog open={!!editingRecord} onOpenChange={(open) => !open && setEditingRecord(null)}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Edit Transaction</DialogTitle>
          </DialogHeader>
          {editingRecord && (
            <RecordForm 
              initialData={editingRecord} 
              onSubmit={handleUpdate} 
              onCancel={() => setEditingRecord(null)} 
            />
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
