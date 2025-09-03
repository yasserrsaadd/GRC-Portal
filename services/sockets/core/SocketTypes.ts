export interface SocketConfig {
  namespace?: string;
  room?: string;
  events: string[];
  autoConnect: boolean;
  reconnection?: boolean;
  maxRetries?: number;
  retryDelay?: number;
  userId?: string;
  debug?: boolean;
}

export interface SocketEventHandler {
  event: string;
  callback: (data: unknown) => void;
  once?: boolean;
}

export interface SocketState {
  isConnected: boolean;
  isConnecting: boolean;
  error: string | null;
  retryCount: number;
  lastConnected: Date | null;
}

export interface BaseSocketInterface {
  connect(): Promise<void>;
  disconnect(): void;
  emit(event: string, data?: unknown): void;
  on(event: string, callback: (data: unknown) => void): void;
  off(event: string, callback?: (data: unknown) => void): void;
  once(event: string, callback: (data: unknown) => void): void;
  getState(): SocketState;
  isConnected(): boolean;
}

export interface GlobalSocketEvents {
  notification: (data: NotificationData) => void;
  profile_update: (data: ProfileData) => void;
  system_message: (data: SystemMessageData) => void;
  user_status: (data: UserStatusData) => void;
}

export interface NotificationData {
  id: string;
  type: 'info' | 'success' | 'warning' | 'error';
  title: string;
  message: string;
  timestamp: string;
  userId: string;
  read?: boolean;
}

export interface ProfileData {
  userId: string;
  field: string;
  value: unknown;
  timestamp: string;
}

export interface SystemMessageData {
  type: 'maintenance' | 'update' | 'announcement';
  message: string;
  priority: 'low' | 'medium' | 'high';
  timestamp: string;
}

export interface UserStatusData {
  userId: string;
  status: 'online' | 'offline' | 'away';
  lastSeen?: string;
}

export type SocketNamespace = 'global' | 'orders' | 'chat' | 'dashboard' | 'admin';

export interface SystemSocketConfig extends SocketConfig {
  systemId: string;
  namespace: SocketNamespace;
}
