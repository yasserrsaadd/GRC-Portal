'use client';

import React from 'react';
import { SocketProvider } from '../services/sockets/providers/SocketProvider';

interface AppWithSocketsProps {
  children: React.ReactNode;
  userId: string;
}

export default function AppWithSockets({ children, userId }: AppWithSocketsProps) {
  return (
    <SocketProvider userId={userId} autoInitialize={true}>
      {children}
    </SocketProvider>
  );
}
