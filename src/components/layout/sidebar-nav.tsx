
'use client';

import { usePathname, useRouter } from 'next/navigation';
import { BookOpen, FileText, ShoppingCart, LogOut, User, Soup, ClipboardList, LayoutDashboard, Settings, CircleDollarSign, Shield, Warehouse, Truck, Users } from 'lucide-react';
import Link from 'next/link';

import {
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  SidebarSeparator,
} from '@/components/ui/sidebar';
import { Logo } from '@/components/logo';
import { useOrder } from '@/context/order-context';
import { Badge } from '@/components/ui/badge';
import { useAuth } from '@/context/auth-context';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '../ui/dropdown-menu';

const links = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard, roles: ['Manager'] },
  { href: '/menu', label: 'Menu', icon: BookOpen, roles: ['Manager', 'Service Boy', 'Waiter'] },
  { href: '/order', label: 'Current Order', icon: ShoppingCart, roles: ['Manager', 'Service Boy', 'Waiter'] },
  { href: '/kitchen', label: 'Kitchen Display', icon: Soup, roles: ['Chef', 'Manager', 'Assistant Chef'] },
  { href: '/due-payments', label: 'Due Payments', icon: CircleDollarSign, roles: ['Manager'] },
  { href: '/inventory', label: 'Inventory', icon: Warehouse, roles: ['Manager'] },
  { href: '/suppliers', label: 'Suppliers', icon: Truck, roles: ['Manager'] },
  { href: '/reports', label: 'Reports', icon: FileText, roles: ['Manager'] },
  { href: '/menu-management', label: 'Menu Management', icon: Settings, roles: ['Manager'] },
  { href: '/user-management', label: 'User Management', icon: Users, roles: ['Manager'] },
  { href: '/admin', label: 'Admin', icon: Shield, roles: ['Manager'] },
  { href: '/attendance', label: 'Attendance', icon: ClipboardList, roles: ['Dishwasher', 'Manager', 'Service Boy', 'Chef', 'Waiter', 'Assistant Chef'] },
];

export default function SidebarNav() {
  const pathname = usePathname();
  const router = useRouter();
  const { totalItems } = useOrder();
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
    router.push('/login');
  };
  
  const visibleLinks = links.filter(link => user?.role && link.roles.includes(user.role)).sort((a,b) => {
      // Keep attendance at the bottom
      if (a.href === '/attendance') return 1;
      if (b.href === '/attendance') return -1;
      return 0;
  });

  if (user?.role === 'Dishwasher') {
    // For dishwasher, we show a special simplified view, handled in the layout.
    return null;
  }

  return (
    <>
      <SidebarHeader>
        <Logo />
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          {visibleLinks.map((link) => (
            <SidebarMenuItem key={link.href}>
              <SidebarMenuButton
                asChild
                isActive={pathname.startsWith(link.href)}
              >
                <Link href={link.href}>
                  <link.icon />
                  <span>{link.label}</span>
                  {link.href === '/order' && totalItems > 0 && (
                    <Badge variant="secondary" className="ml-auto">{totalItems}</Badge>
                  )}
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarSeparator />
      <SidebarFooter>
        {user ? (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <div className="flex items-center gap-3 cursor-pointer p-2 rounded-md hover:bg-sidebar-accent">
                <Avatar className="h-9 w-9">
                  <AvatarImage src={`https://api.dicebear.com/8.x/initials/svg?seed=${user.name}`} />
                  <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div className="overflow-hidden">
                  <p className="font-semibold text-sm truncate">{user.name}</p>
                  <p className="text-xs text-sidebar-foreground/70 truncate">{user.email}</p>
                </div>
              </div>
            </DropdownMenuTrigger>
            <DropdownMenuContent side="right" align="start" className="w-56">
              <DropdownMenuLabel>My Account ({user.role})</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={handleLogout}>
                <LogOut className="mr-2 h-4 w-4" />
                <span>Log out</span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        ) : (
           <SidebarMenu>
            <SidebarMenuItem>
                <SidebarMenuButton asChild isActive={pathname.startsWith('/login')}>
                     <Link href="/login">
                        <User />
                        <span>Login</span>
                    </Link>
                </SidebarMenuButton>
            </SidebarMenuItem>
           </SidebarMenu>
        )}
      </SidebarFooter>
    </>
  );
}
