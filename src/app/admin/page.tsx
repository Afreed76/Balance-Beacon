
"use client"

import { useState } from 'react';
import { useFinanceStore } from '@/hooks/use-finance-store';
import Navbar from '@/components/layout/Navbar';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from '@/components/ui/table';
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogTrigger 
} from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { User, UserRole } from '@/lib/types';
import { Plus, UserPlus, Mail, Shield, CheckCircle, XCircle } from 'lucide-react';

export default function AdminPage() {
  const { users, currentUserRole, addUser, updateUser } = useFinanceStore();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [newUser, setNewUser] = useState<Omit<User, 'id'>>({
    name: '',
    email: '',
    role: 'Viewer',
    status: 'Active'
  });

  if (currentUserRole !== 'Admin') {
    return (
      <div className="min-h-screen flex flex-col bg-background">
        <Navbar />
        <main className="flex-1 flex items-center justify-center p-8">
          <Card className="max-w-md border-2 shadow-lg">
            <CardHeader className="text-center">
              <div className="bg-rose-100 text-rose-600 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="h-6 w-6" />
              </div>
              <CardTitle className="font-headline font-black text-2xl">Access Denied</CardTitle>
              <CardDescription>Only Administrators can access this portal.</CardDescription>
            </CardHeader>
            <CardContent className="text-center">
              <Button asChild className="w-full">
                <a href="/">Return to Dashboard</a>
              </Button>
            </CardContent>
          </Card>
        </main>
      </div>
    );
  }

  const handleAddUser = () => {
    addUser(newUser);
    setIsDialogOpen(false);
    setNewUser({ name: '', email: '', role: 'Viewer', status: 'Active' });
  };

  const toggleStatus = (user: User) => {
    updateUser(user.id, { status: user.status === 'Active' ? 'Inactive' : 'Active' });
  };

  const changeRole = (user: User, role: UserRole) => {
    updateUser(user.id, { role });
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-headline font-black tracking-tight text-primary">User Management</h1>
            <p className="text-muted-foreground">Control access and assign organizational roles.</p>
          </div>
          
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button className="gap-2 shadow-md rounded-xl">
                <UserPlus className="h-4 w-4" />
                Invite User
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-md">
              <DialogHeader>
                <DialogTitle>Invite New Member</DialogTitle>
              </DialogHeader>
              <div className="space-y-4 pt-4">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase text-muted-foreground">Full Name</label>
                  <Input value={newUser.name} onChange={(e) => setNewUser({...newUser, name: e.target.value})} placeholder="John Doe" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase text-muted-foreground">Email Address</label>
                  <Input value={newUser.email} onChange={(e) => setNewUser({...newUser, email: e.target.value})} placeholder="john@example.com" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase text-muted-foreground">Initial Role</label>
                  <Select value={newUser.role} onValueChange={(val) => setNewUser({...newUser, role: val as UserRole})}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Admin">Admin</SelectItem>
                      <SelectItem value="Analyst">Analyst</SelectItem>
                      <SelectItem value="Viewer">Viewer</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex justify-end gap-2 pt-4">
                  <Button variant="outline" onClick={() => setIsDialogOpen(false)}>Cancel</Button>
                  <Button onClick={handleAddUser}>Send Invitation</Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
           <Card className="border-2 shadow-sm text-center p-6 bg-slate-50/50">
             <p className="text-xs font-bold uppercase text-muted-foreground mb-1">Total Users</p>
             <p className="text-4xl font-black text-primary">{users.length}</p>
           </Card>
           <Card className="border-2 shadow-sm text-center p-6 bg-slate-50/50">
             <p className="text-xs font-bold uppercase text-muted-foreground mb-1">Active</p>
             <p className="text-4xl font-black text-emerald-600">{users.filter(u => u.status === 'Active').length}</p>
           </Card>
           <Card className="border-2 shadow-sm text-center p-6 bg-slate-50/50">
             <p className="text-xs font-bold uppercase text-muted-foreground mb-1">Admins</p>
             <p className="text-4xl font-black text-blue-600">{users.filter(u => u.role === 'Admin').length}</p>
           </Card>
           <Card className="border-2 shadow-sm text-center p-6 bg-slate-50/50">
             <p className="text-xs font-bold uppercase text-muted-foreground mb-1">Pending</p>
             <p className="text-4xl font-black text-amber-500">0</p>
           </Card>
        </div>

        <Card className="border-2 shadow-sm overflow-hidden">
          <CardContent className="p-0">
            <Table>
              <TableHeader className="bg-slate-50/50">
                <TableRow>
                  <TableHead className="w-64 font-bold uppercase text-[10px] tracking-widest text-muted-foreground">User</TableHead>
                  <TableHead className="font-bold uppercase text-[10px] tracking-widest text-muted-foreground">Role</TableHead>
                  <TableHead className="font-bold uppercase text-[10px] tracking-widest text-muted-foreground">Status</TableHead>
                  <TableHead className="text-right font-bold uppercase text-[10px] tracking-widest text-muted-foreground">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {users.map((user) => (
                  <TableRow key={user.id} className="group hover:bg-slate-50/80">
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center font-bold text-primary">
                          {user.name[0]}
                        </div>
                        <div className="flex flex-col">
                          <span className="font-bold text-slate-800">{user.name}</span>
                          <span className="text-xs text-muted-foreground flex items-center gap-1">
                            <Mail className="h-3 w-3" /> {user.email}
                          </span>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Select value={user.role} onValueChange={(val) => changeRole(user, val as UserRole)}>
                        <SelectTrigger className="w-32 h-8 text-xs font-medium bg-transparent border-0 hover:border shadow-none">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Admin">Admin</SelectItem>
                          <SelectItem value="Analyst">Analyst</SelectItem>
                          <SelectItem value="Viewer">Viewer</SelectItem>
                        </SelectContent>
                      </Select>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        {user.status === 'Active' ? (
                          <span className="flex items-center gap-1 text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
                            <CheckCircle className="h-3 w-3" /> ACTIVE
                          </span>
                        ) : (
                          <span className="flex items-center gap-1 text-[10px] font-bold text-rose-600 bg-rose-50 px-2 py-0.5 rounded-full">
                            <XCircle className="h-3 w-3" /> INACTIVE
                          </span>
                        )}
                      </div>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex items-center justify-end gap-3">
                         <span className="text-xs text-muted-foreground">{user.status === 'Active' ? 'Enabled' : 'Disabled'}</span>
                         <Switch 
                           checked={user.status === 'Active'} 
                           onCheckedChange={() => toggleStatus(user)}
                         />
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
