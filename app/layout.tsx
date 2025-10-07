import React from 'react';
import { Geist, Geist_Mono } from 'next/font/google';
import '@/styles/globals.css';

import { ProtectedRoute } from '@/components/layout/auth';
import { AuthProvider } from '@/context';
import { setupCustomLogger } from '@/lib/utils/customLogger';
import { PopupProvider } from '@/components/popup/PopupProvider';
import { ThemeProvider } from '@/components/theme-provider';
import { AlertProvider } from '@/context/alert-context';
import { AlertContainer } from '@/components/layout/alerts';
import { GlobalLoading } from '@/components/layout/GlobalLoading';
import type { Metadata } from 'next';

import NextTopLoader from 'nextjs-toploader';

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

export const metadata: Metadata = {
  title: 'Sustaingrc',
  description: 'Sustaingrc Portal',
  icons: {
    icon: [
      {
        url: '/favicon.ico',
        sizes: '16x16',
        type: 'image/x-icon',
      },
      {
        url: '/favicon.svg',
        type: 'image/svg+xml',
      },
      {
        url: '/favicon-96x96.png',
        sizes: '96x96',
        type: 'image/png',
      },
    ],
    shortcut: '/favicon.ico',
    apple: [
      {
        url: '/favicon-96x96.png',
        sizes: '96x96',
        type: 'image/png',
      },
    ],
  },
};

export default function layout({ children }: Props) {
  return (
    <html lang="en" suppressHydrationWarning={true} data-lt-installed="true">
      <head>
        <link rel="icon" href="/favicon.ico" sizes="16x16" />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/favicon-96x96.png" />
      </head>
      <body
        data-new-gr-c-s-check-loaded="8.931.0"
        data-gr-ext-installed=""
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen bg-page font-sans`}
      >
        <NextTopLoader
          color="#2299DD"
          initialPosition={0.08}
          crawlSpeed={200}
          height={7}
          crawl={true}
          showSpinner={false}
          easing="ease"
          speed={200}
          shadow="0 0 10px #2299DD,0 0 5px #2299DD"
        />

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
                <GlobalLoading>
                  <main className="w-full">
                    <div className="flex flex-1 flex-col gap-4 w-full">{children}</div>
                    <PopupProvider />
                  </main>
                </GlobalLoading>
              </ThemeProvider>
            </ProtectedRoute>
          </AuthProvider>
          <AlertContainer />
        </AlertProvider>
      </body>
    </html >
  );
}
