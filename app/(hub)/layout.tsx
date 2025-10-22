import { AppSidebar } from '@/components/app-sidebar';
import type React from 'react';
// import {
//     Breadcrumb,
//     BreadcrumbItem,
//     BreadcrumbLink,
//     BreadcrumbList,
//     BreadcrumbPage,
//     BreadcrumbSeparator,
// } from '@/components/ui/breadcrumb';
import { ProtectedRoute } from '@/components/layout/auth';
import NavBar from '@/components/NavBar/NavBar';
import { SidebarInset, SidebarProvider } from '@/components/ui/sidebar';

type Props = {
    children: React.ReactNode;
};

export default function layout({ children }: Props) {
    return <>
        <ProtectedRoute>
            <SidebarProvider
                style={
                    {
                        '--sidebar-width': '280px',
                    } as React.CSSProperties
                }
                className="w-full border-strong"
            >
                <AppSidebar />
                <SidebarInset className='overflow-x-hidden'>
                    <div className="h-[80px] bg-bg sticky z-50 top-0 flex shrink-0 items-center gap-2 border-b border-border-strong p-4">
                        <NavBar />

                    </div>
                    <div className="flex flex-1 flex-col gap-4 p-4 w-full">{children}</div>
                </SidebarInset>
            </SidebarProvider>
        </ProtectedRoute>
    </>;
}
