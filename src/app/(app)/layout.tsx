
import { Sidebar, SidebarProvider, SidebarInset } from '@/components/ui/sidebar';
import SidebarNav from '@/components/layout/sidebar-nav';
import { AuthProvider, useAuth } from '@/context/auth-context';
import AttendancePage from './attendance/page';

function AppWithSidebar({ children }: { children: React.ReactNode }) {
    const { user } = useAuth();
    
    // Dishwasher only sees the attendance page
    if (user?.role === 'Dishwasher') {
        return <AttendancePage />;
    }

    return (
        <SidebarProvider>
            <div className="flex min-h-screen">
                <Sidebar className="no-print">
                    <SidebarNav />
                </Sidebar>
                <SidebarInset>
                    {children}
                </SidebarInset>
            </div>
        </SidebarProvider>
    )
}

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <AuthProvider>
        <AppWithSidebar>{children}</AppWithSidebar>
    </AuthProvider>
  );
}
