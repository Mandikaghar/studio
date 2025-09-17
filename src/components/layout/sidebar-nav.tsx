'use client';

import { usePathname } from 'next/navigation';
import { BookOpen, FileText, ShoppingCart } from 'lucide-react';
import Link from 'next/link';

import {
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from '@/components/ui/sidebar';
import { Logo } from '@/components/logo';
import { useOrder } from '@/context/order-context';
import { Badge } from '@/components/ui/badge';

const links = [
  { href: '/menu', label: 'Menu', icon: BookOpen },
  { href: '/order', label: 'Current Order', icon: ShoppingCart },
  { href: '/reports', label: 'Reports', icon: FileText },
];

export default function SidebarNav() {
  const pathname = usePathname();
  const { totalItems } = useOrder();

  return (
    <>
      <SidebarHeader>
        <Logo />
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          {links.map((link) => (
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
    </>
  );
}
