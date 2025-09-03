'use client';

import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
  ReactNode,
} from 'react';
import { SocketManager } from '../core/SocketManager';
import { GlobalSocket } from '../global/GlobalSocket';

interface SocketContextType {
  socketManager: SocketManager;
  globalSocket: GlobalSocket | null;
  isInitialized: boolean;
  connectionStatus: {
    global: boolean;
    systems: Record<string, boolean>;
    totalConnected: number;
  };
  initializeSocket: (userId: string) => Promise<void>;
  destroySocket: () => void;
}

const SocketContext = createContext<SocketContextType | null>(null);

interface SocketProviderProps {
  children: ReactNode;
  userId?: string;
  autoInitialize?: boolean;
}

export function SocketProvider({ children, userId, autoInitialize = true }: SocketProviderProps) {
  const [socketManager] = useState(() => SocketManager.getInstance());
  const [globalSocket, setGlobalSocket] = useState<GlobalSocket | null>(null);
  const [isInitialized, setIsInitialized] = useState(false);
  const [connectionStatus, setConnectionStatus] = useState({
    global: false,
    systems: {},
    totalConnected: 0,
  });

  const updateConnectionStatus = useCallback(() => {
    const status = socketManager.getConnectionStatus();
    setConnectionStatus(status);
  }, [socketManager]);

  const initializeSocket = useCallback(
    async (userIdParam: string) => {
      try {
        await socketManager.initialize(userIdParam);
        const global = socketManager.getGlobalSocket();
        setGlobalSocket(global);
        setIsInitialized(true);

        // Update connection status
        updateConnectionStatus();
      } catch (error) {
        console.error('Failed to initialize socket:', error);
      }
    },
    [socketManager, updateConnectionStatus],
  );

  const destroySocket = useCallback(() => {
    socketManager.destroy();
    setGlobalSocket(null);
    setIsInitialized(false);
    setConnectionStatus({
      global: false,
      systems: {},
      totalConnected: 0,
    });
  }, [socketManager]);

  // Auto initialize
  useEffect(() => {
    if (autoInitialize && userId && !isInitialized) {
      initializeSocket(userId);
    }
  }, [userId, autoInitialize, isInitialized, initializeSocket]);

  // Connection status updater
  useEffect(() => {
    if (!isInitialized) return;

    const interval = setInterval(updateConnectionStatus, 2000);
    return () => clearInterval(interval);
  }, [isInitialized, updateConnectionStatus]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (isInitialized) {
        destroySocket();
      }
    };
  }, [isInitialized, destroySocket]);

  const contextValue: SocketContextType = {
    socketManager,
    globalSocket,
    isInitialized,
    connectionStatus,
    initializeSocket,
    destroySocket,
  };

  return <SocketContext.Provider value={contextValue}>{children}</SocketContext.Provider>;
}

export function useSocket(): SocketContextType {
  const context = useContext(SocketContext);
  if (!context) {
    throw new Error('useSocket must be used within a SocketProvider');
  }
  return context;
}
