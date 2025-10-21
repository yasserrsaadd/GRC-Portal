import { AuthProvider } from '@/context';
import type React from 'react';

type Props = {
  children: React.ReactNode;
};

export default function layout({ children }: Props) {
  return (
    <AuthProvider>
      <div>{children}</div>
    </AuthProvider>
);
}
