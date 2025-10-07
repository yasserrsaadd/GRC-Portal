import React from 'react';
import { AppSidebar } from '@/components/app-sidebar';
import { SidebarInset, SidebarProvider } from '@/components/ui/sidebar';
// import {
//     Breadcrumb,
//     BreadcrumbItem,
//     BreadcrumbLink,
//     BreadcrumbList,
//     BreadcrumbPage,
//     BreadcrumbSeparator,
// } from '@/components/ui/breadcrumb';
import NavBar from '@/components/NavBar/NavBar';

type Props = {
    children: React.ReactNode;
};

export default function layout({ children }: Props) {
    return <>
        <SidebarProvider
            style={
                {
                    '--sidebar-width': '280px',
                } as React.CSSProperties
            }
            className="w-full border-strong"
        >
            <AppSidebar />
            {/* Added overflow-x-hidden to fix content scroll right the sidebar */}
            <SidebarInset className='overflow-x-hidden'>
                <div className="h-[50px] bg-background sticky top-0 flex shrink-0 items-center gap-2 border-b border-strong shadow-sm p-4">
                    {/* <Breadcrumb>
                        <BreadcrumbList>
                            <BreadcrumbItem className="hidden md:block">
                                <BreadcrumbLink href="#">All Inboxes</BreadcrumbLink>
                            </BreadcrumbItem>
                            <BreadcrumbSeparator className="hidden md:block" />
                            <BreadcrumbItem>
                                <BreadcrumbPage>Inbox</BreadcrumbPage>
                            </BreadcrumbItem>
                        </BreadcrumbList>
                    </Breadcrumb> */}
                    <NavBar />

                </div>
                <div className="flex flex-1 flex-col gap-4 p-4 w-full">{children}</div>
            </SidebarInset>
        </SidebarProvider>
    </>;
}
