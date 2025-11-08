import type React from 'react';
import { AppSidebar } from '@/components/app-sidebar';
import { ProtectedRoute } from '@/components/layout/auth';
import { SidebarInset, SidebarProvider } from '@/components/ui/sidebar';

type Props = {
    children: React.ReactNode;
};

export default function layout({ children }: Props) {
    return <>
        {/* <ProtectedRoute> */}
            <SidebarProvider
                style={
                    {
                        '--sidebar-width': '280px',
                    } as React.CSSProperties
                }
                className="w-full"
            >
                <AppSidebar />
                <SidebarInset className='overflow-x-hidden'>
                    <div className="flex flex-1 flex-col gap-4 p-4 w-full">{children}</div>
                </SidebarInset>
            </SidebarProvider>
        {/* </ProtectedRoute> */}
    </>;
}
