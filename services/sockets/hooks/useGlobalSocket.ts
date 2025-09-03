import { useEffect, useState, useCallback, useRef } from 'react';
import { SocketManager } from '../core/SocketManager';
import { GlobalSocket } from '../global/GlobalSocket';
import {
  NotificationData,
  ProfileData,
  SystemMessageData,
  UserStatusData,
} from '../core/SocketTypes';

interface UseGlobalSocketOptions {
  userId: string;
  autoConnect?: boolean;
  onNotification?: (data: NotificationData) => void;
  onProfileUpdate?: (data: ProfileData) => void;
  onSystemMessage?: (data: SystemMessageData) => void;
  onUserStatus?: (data: UserStatusData) => void;
}

interface GlobalSocketState {
  isConnected: boolean;
  isConnecting: boolean;
  error: string | null;
  retryCount: number;
}

export function useGlobalSocket(options: UseGlobalSocketOptions) {
  const [state, setState] = useState<GlobalSocketState>({
    isConnected: false,
    isConnecting: false,
    error: null,
    retryCount: 0,
  });

  const socketRef = useRef<GlobalSocket | null>(null);
  const managerRef = useRef<SocketManager>(SocketManager.getInstance());

  const updateState = useCallback(() => {
    if (socketRef.current) {
      const socketState = socketRef.current.getState();
      setState({
        isConnected: socketState.isConnected,
        isConnecting: socketState.isConnecting,
        error: socketState.error,
        retryCount: socketState.retryCount,
      });
    }
  }, []);

  const connect = useCallback(async () => {
    try {
      await managerRef.current.initialize(options.userId);
      socketRef.current = managerRef.current.getGlobalSocket();
      updateState();
    } catch (error) {
      console.error('Failed to initialize global socket:', error);
    }
  }, [options.userId, updateState]);

  const disconnect = useCallback(() => {
    if (socketRef.current) {
      socketRef.current.disconnect();
      updateState();
    }
  }, [updateState]);

  const emit = useCallback((event: string, data?: unknown) => {
    if (socketRef.current) {
      socketRef.current.emit(event, data);
    }
  }, []);

  const markNotificationAsRead = useCallback((notificationId: string) => {
    if (socketRef.current) {
      socketRef.current.markNotificationAsRead(notificationId);
    }
  }, []);

  const updateProfile = useCallback((field: string, value: unknown) => {
    if (socketRef.current) {
      socketRef.current.updateProfile(field, value);
    }
  }, []);

  const setUserStatus = useCallback((status: 'online' | 'away') => {
    if (socketRef.current) {
      socketRef.current.setUserStatus(status);
    }
  }, []);

  const getUnreadNotifications = useCallback(() => {
    if (socketRef.current) {
      socketRef.current.getUnreadNotifications();
    }
  }, []);

  const getUsersOnline = useCallback(() => {
    if (socketRef.current) {
      socketRef.current.getUsersOnline();
    }
  }, []);

  const startTyping = useCallback((context: string) => {
    if (socketRef.current) {
      socketRef.current.startTyping(context);
    }
  }, []);

  const stopTyping = useCallback((context: string) => {
    if (socketRef.current) {
      socketRef.current.stopTyping(context);
    }
  }, []);

  // Setup event listeners
  useEffect(() => {
    if (!socketRef.current) return;

    const socket = socketRef.current;

    // Setup event handlers
    if (options.onNotification) {
      socket.onNotification(options.onNotification);
    }

    if (options.onProfileUpdate) {
      socket.onProfileUpdate(options.onProfileUpdate);
    }

    if (options.onSystemMessage) {
      socket.onSystemMessage(options.onSystemMessage);
    }

    if (options.onUserStatus) {
      socket.onUserStatusChange(options.onUserStatus);
    }

    // Setup state update listener
    const stateUpdateInterval = setInterval(updateState, 1000);

    return () => {
      clearInterval(stateUpdateInterval);
    };
  }, [
    options.onNotification,
    options.onProfileUpdate,
    options.onSystemMessage,
    options.onUserStatus,
    updateState,
  ]);

  // Auto connect
  useEffect(() => {
    if (options.autoConnect !== false && options.userId) {
      connect();
    }

    return () => {
      // Clean up on unmount
      if (socketRef.current) {
        socketRef.current.disconnect();
      }
    };
  }, [options.userId, options.autoConnect, connect]);

  return {
    ...state,
    socket: socketRef.current,
    connect,
    disconnect,
    emit,
    markNotificationAsRead,
    updateProfile,
    setUserStatus,
    getUnreadNotifications,
    getUsersOnline,
    startTyping,
    stopTyping,
  };
}
