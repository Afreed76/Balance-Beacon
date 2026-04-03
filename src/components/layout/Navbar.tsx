
"use client"

import Link from 'next/link';
import { useFinanceStore } from '@/hooks/use-finance-store';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { UserRole } from '@/lib/types';
import { Wallet, Shield, BarChart3, Users, LogOut, ChevronDown } from 'lucide-react';

export default function Navbar() {
  const { currentUserRole, switchRole } = useFinanceStore();

  const roleColors: Record<UserRole, string> = {
    Admin: 'bg-primary text-primary-foreground',
    Analyst: 'bg-blue-100 text-blue-800',
    Viewer: 'bg-slate-100 text-slate-800',
  };

  return (
    <nav className="border-b bg-white sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex items-center gap-8">
            <Link href="/" className="flex items-center gap-2 group">
              <div className="bg-primary p-2 rounded-lg transition-transform group-hover:scale-110">
                <Wallet className="h-5 w-5 text-white" />
              </div>
              <span className="font-headline font-bold text-xl tracking-tight text-primary">Balance Beacon</span>
            </Link>
            
            <div className="hidden md:flex items-center gap-1">
              <Button variant="ghost" asChild className="gap-2">
                <Link href="/">
                  <BarChart3 className="h-4 w-4" />
                  Dashboard
                </Link>
              </Button>
              <Button variant="ghost" asChild className="gap-2">
                <Link href="/records">
                  <Wallet className="h-4 w-4" />
                  Records
                </Link>
              </Button>
              {currentUserRole === 'Admin' && (
                <Button variant="ghost" asChild className="gap-2">
                  <Link href="/admin">
                    <Users className="h-4 w-4" />
                    Admin
                  </Link>
                </Button>
              )}
            </div>
          </div>

          <div className="flex items-center gap-4">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" size="sm" className="gap-2 rounded-full border-2 hover:bg-slate-50">
                  <div className={`text-[10px] font-bold px-1.5 py-0.5 rounded-sm uppercase ${roleColors[currentUserRole]}`}>
                    {currentUserRole}
                  </div>
                  <span className="hidden sm:inline font-medium text-xs">Switch Role</span>
                  <ChevronDown className="h-3 w-3 opacity-50" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-48">
                <DropdownMenuLabel>Temporary Identity</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={() => switchRole('Admin')} className="gap-2">
                  <Shield className="h-4 w-4" /> Admin
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => switchRole('Analyst')} className="gap-2">
                  <BarChart3 className="h-4 w-4" /> Analyst
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => switchRole('Viewer')} className="gap-2">
                  <Wallet className="h-4 w-4" /> Viewer
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-primary">
              <LogOut className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
}
