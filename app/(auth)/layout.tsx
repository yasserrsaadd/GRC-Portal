import type React from 'react';
import { ThemeToggle } from '@/components/theme-toggle';
import { AuthProvider } from '@/context';

type Props = {
  children: React.ReactNode;
};

export default function layout({ children }: Props) {
  return (
    <AuthProvider>
      <div>{children}</div>
      <div className='z-50 absolute bottom-10 left-10 w-8 h-8 rounded-2xl flex items-center justify-center overflow-hidden'>
        <ThemeToggle />
      </div>
    </AuthProvider>
  );
}
