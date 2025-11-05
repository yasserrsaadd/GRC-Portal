import { AlertContainer } from '@/components/layout/alerts';
import { PopupProvider } from '@/components/popup/PopupProvider';
import { ThemeProvider } from '@/components/theme-provider';
import { Toaster } from '@/components/ui/sonner';
import { AuthProvider } from '@/context';
import { AlertProvider } from '@/context/alert-context';
import '@/styles/globals.css';
import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import NextTopLoader from 'nextjs-toploader';
import type React from 'react';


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
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  const theme = localStorage.getItem('portal-ui-theme') || 'light';
                  document.documentElement.setAttribute('data-theme', theme);
                  document.documentElement.style.colorScheme = theme;
                } catch (e) {}
              })();
            `,
          }}
        />
      </head>
      <body
        data-new-gr-c-s-check-loaded="8.931.0"
        data-gr-ext-installed=""
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen bg-bg font-sans`}
      >
        <NextTopLoader
          color="#36999b"
          initialPosition={0.08}
          crawlSpeed={200}
          height={7}
          crawl={true}
          showSpinner={false}
          easing="ease"
          speed={200}
          shadow="#36999b,0 0 5px #36999b"
        />

        <AlertProvider position="bottom-right" /* defaultDuration left undefined => persist by default */>
          <AuthProvider>

            <ThemeProvider>
              <main className="w-full">
                <div className="flex flex-1 flex-col gap-4 w-full">{children}</div>
                <PopupProvider />
                {/* <PopupProvider /> */}
              </main>
            </ThemeProvider>
          </AuthProvider>
          <AlertContainer />
        </AlertProvider>
        <Toaster />
      </body>
    </html >
  );
}
