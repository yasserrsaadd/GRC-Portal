import { useEffect, useState, useCallback, useRef } from 'react';
import { SocketManager } from '../core/SocketManager';
import { SystemSocket } from '../private/SystemSocket';
import { SocketNamespace, SocketState, SystemSocketConfig } from '../core/SocketTypes';

interface UseSystemSocketOptions {
  systemId: string;
  namespace: SocketNamespace;
  autoConnect?: boolean;
  events?: string[];
  onConnect?: () => void;
  onDisconnect?: (reason: string) => void;
  onDataUpdate?: (data: unknown) => void;
  onSystemNotification?: (data: unknown) => void;
  onUserAction?: (data: unknown) => void;
  additionalConfig?: Partial<SystemSocketConfig>;
}

interface SystemSocketHookReturn {
  socket: SystemSocket | null;
  isConnected: boolean;
  isConnecting: boolean;
  error: string | null;
  retryCount: number;
  connect: () => Promise<void>;
  disconnect: () => void;
  emit: (event: string, data?: unknown) => void;
  joinRoom: (roomId: string) => void;
  leaveRoom: (roomId: string) => void;
  sendSystemMessage: (type: string, data: unknown) => void;
  requestSystemData: (dataType: string, filters?: Record<string, unknown>) => void;
  updateSystemData: (dataType: string, data: unknown) => void;
}

export function useSystemSocket(options: UseSystemSocketOptions): SystemSocketHookReturn {
  const [state, setState] = useState<SocketState>({
    isConnected: false,
    isConnecting: false,
    error: null,
    retryCount: 0,
    lastConnected: null,
  });

  const socketRef = useRef<SystemSocket | null>(null);
  const managerRef = useRef<SocketManager>(SocketManager.getInstance());
  const isInitializedRef = useRef(false);
  const optionsRef = useRef(options);

  // Update options ref when options change
  useEffect(() => {
    optionsRef.current = options;
  }, [options]);

  const updateState = useCallback(() => {
    if (socketRef.current) {
      const socketState = socketRef.current.getState();
      setState(socketState);
    }
  }, []);

  const connect = useCallback(async () => {
    try {
      setState((prev) => ({ ...prev, isConnecting: true }));

      const socket = await managerRef.current.connectSystemSocket(
        optionsRef.current.systemId,
        optionsRef.current.namespace,
      );

      socketRef.current = socket;
      updateState();

      if (optionsRef.current.onConnect) {
        optionsRef.current.onConnect();
      }
    } catch (error) {
      console.error(
        `Failed to connect system socket ${optionsRef.current.namespace}_${optionsRef.current.systemId}:`,
        error,
      );
      setState((prev) => ({
        ...prev,
        isConnecting: false,
        error: error instanceof Error ? error.message : 'Connection failed',
      }));
    }
  }, [updateState]);

  const disconnect = useCallback(() => {
    if (socketRef.current) {
      managerRef.current.disconnectSystemSocket(
        optionsRef.current.systemId,
        optionsRef.current.namespace,
      );
      socketRef.current = null;
      setState({
        isConnected: false,
        isConnecting: false,
        error: null,
        retryCount: 0,
        lastConnected: null,
      });

      if (optionsRef.current.onDisconnect) {
        optionsRef.current.onDisconnect('manual_disconnect');
      }
    }
  }, []);

  const emit = useCallback((event: string, data?: unknown) => {
    if (socketRef.current && socketRef.current.isConnected()) {
      socketRef.current.emit(event, data);
    }
  }, []);

  const joinRoom = useCallback((roomId: string) => {
    if (socketRef.current) {
      socketRef.current.joinRoom(roomId);
    }
  }, []);

  const leaveRoom = useCallback((roomId: string) => {
    if (socketRef.current) {
      socketRef.current.leaveRoom(roomId);
    }
  }, []);

  const sendSystemMessage = useCallback((type: string, data: unknown) => {
    if (socketRef.current) {
      socketRef.current.sendSystemMessage(type, data);
    }
  }, []);

  const requestSystemData = useCallback((dataType: string, filters?: Record<string, unknown>) => {
    if (socketRef.current) {
      socketRef.current.requestSystemData(dataType, filters);
    }
  }, []);

  const updateSystemData = useCallback((dataType: string, data: unknown) => {
    if (socketRef.current) {
      socketRef.current.updateSystemData(dataType, data);
    }
  }, []);

  // Initialize socket
  useEffect(() => {
    if (!isInitializedRef.current) {
      const initializeSocket = async () => {
        try {
          const socket = await managerRef.current.createSystemSocket(
            optionsRef.current.systemId,
            optionsRef.current.namespace,
            optionsRef.current.additionalConfig,
          );
          socketRef.current = socket;
          isInitializedRef.current = true;
          updateState();
        } catch (error) {
          console.error('Failed to create system socket:', error);
        }
      };

      initializeSocket();
    }
  }, [updateState]);

  // Setup event listeners
  useEffect(() => {
    if (!socketRef.current) return;

    const socket = socketRef.current;
    const currentOptions = optionsRef.current;

    // Setup event handlers
    if (currentOptions.onDataUpdate) {
      socket.on('data_update', currentOptions.onDataUpdate);
    }

    if (currentOptions.onSystemNotification) {
      socket.on('system_notification', currentOptions.onSystemNotification);
    }

    if (currentOptions.onUserAction) {
      socket.on('user_action', currentOptions.onUserAction);
    }

    // Custom events
    if (currentOptions.events) {
      currentOptions.events.forEach((event) => {
        socket.on(event, (data: unknown) => {
          console.log(
            `[${currentOptions.namespace}_${currentOptions.systemId}] Received ${event}:`,
            data,
          );
        });
      });
    }

    // State update listener
    const stateUpdateInterval = setInterval(updateState, 1000);

    return () => {
      clearInterval(stateUpdateInterval);

      // Remove event listeners
      if (currentOptions.onDataUpdate) {
        socket.off('data_update', currentOptions.onDataUpdate);
      }
      if (currentOptions.onSystemNotification) {
        socket.off('system_notification', currentOptions.onSystemNotification);
      }
      if (currentOptions.onUserAction) {
        socket.off('user_action', currentOptions.onUserAction);
      }
    };
  }, [updateState]);

  // Auto connect
  useEffect(() => {
    if (optionsRef.current.autoConnect && socketRef.current && !state.isConnected) {
      connect();
    }

    // Cleanup on unmount
    return () => {
      if (socketRef.current && state.isConnected) {
        disconnect();
      }
    };
  }, [state.isConnected, connect, disconnect]);

  return {
    socket: socketRef.current,
    isConnected: state.isConnected,
    isConnecting: state.isConnecting,
    error: state.error,
    retryCount: state.retryCount,
    connect,
    disconnect,
    emit,
    joinRoom,
    leaveRoom,
    sendSystemMessage,
    requestSystemData,
    updateSystemData,
  };
}
