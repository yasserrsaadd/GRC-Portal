import React from 'react';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';
import { AppSidebar } from '@/components/app-sidebar';
import { SidebarInset, SidebarProvider } from '@/components/ui/sidebar';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb';
import { ProtectedRoute } from '@/components/layout/auth';
import { AuthProvider } from '@/context';
import { setupCustomLogger } from '@/lib/utils/customLogger';
import { PopupProvider } from '@/components/popup/PopupProvider';
import { ThemeProvider } from '@/components/theme-provider';
import { AlertProvider } from '@/context/alert-context';
import { AlertContainer } from '@/components/layout/alerts/alert-container';

setupCustomLogger();

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

type Props = {
  children: React.ReactNode;
};

export default function layout({ children }: Props) {
  return (
    <html lang="en" suppressHydrationWarning={true} data-lt-installed="true">
      <body
        data-new-gr-c-s-check-loaded="8.931.0"
        data-gr-ext-installed=""
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen bg-background font-sans`}
      >

        <AlertProvider position="bottom-right" /* defaultDuration left undefined => persist by default */>
          <AuthProvider
            mockUser={{
              id: '0',
              email: 'test@levelupesg.co',
              permissions: ['[hub]:[view-hub]@[platform]', '[hub]:[view-test-component]@[platform]'],
            }}
          >
            <ProtectedRoute>
              <ThemeProvider>
                <main className="w-full">
                  <SidebarProvider
                    style={
                      {
                        '--sidebar-width': '360px',
                      } as React.CSSProperties
                    }
                    className="w-full"
                  >
                    <AppSidebar />
                    <SidebarInset>
                      <div className="h-[50px] bg-background sticky top-0 flex shrink-0 items-center gap-2 border-b p-4">
                        {/* <SidebarTrigger className="-ml-1" /> */}
                        {/* <Separator
                  orientation="vertical"
                  className="mr-2 data-[orientation=vertical]:h-4"
                /> */}
                        <Breadcrumb>
                          <BreadcrumbList>
                            <BreadcrumbItem className="hidden md:block">
                              <BreadcrumbLink href="#">All Inboxes</BreadcrumbLink>
                            </BreadcrumbItem>
                            <BreadcrumbSeparator className="hidden md:block" />
                            <BreadcrumbItem>
                              <BreadcrumbPage>Inbox</BreadcrumbPage>
                            </BreadcrumbItem>
                          </BreadcrumbList>
                        </Breadcrumb>
                      </div>
                      <div className="flex flex-1 flex-col gap-4 p-4 w-full">{children}</div>
                    </SidebarInset>
                  </SidebarProvider>
                  <PopupProvider />
                </main>
              </ThemeProvider>
            </ProtectedRoute>
          </AuthProvider>
          <AlertContainer />
        </AlertProvider>

      </body>
    </html>
  );
}
