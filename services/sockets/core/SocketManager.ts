import { GlobalSocket } from '../global/GlobalSocket';
import { SystemSocket } from '../private/SystemSocket';
import { SocketConfig, SystemSocketConfig, SocketNamespace } from './SocketTypes';

export class SocketManager {
  private static instance: SocketManager | null = null;
  private globalSocket: GlobalSocket | null = null;
  private systemSockets: Map<string, SystemSocket> = new Map();
  private userId: string | null = null;
  private isInitialized: boolean = false;

  private constructor() {}

  static getInstance(): SocketManager {
    if (!SocketManager.instance) {
      SocketManager.instance = new SocketManager();
    }
    return SocketManager.instance;
  }

  async initialize(userId: string): Promise<void> {
    if (this.isInitialized && this.userId === userId) {
      return;
    }

    this.userId = userId;

    // Initialize global socket
    const globalConfig: SocketConfig = {
      events: ['notification', 'profile_update', 'system_message', 'user_status'],
      autoConnect: true,
      reconnection: true,
      maxRetries: 5,
      retryDelay: 3000,
      userId,
      debug: process.env.NODE_ENV === 'development',
    };

    this.globalSocket = GlobalSocket.getInstance(globalConfig);
    await this.globalSocket.initialize(userId);

    this.isInitialized = true;
    this.log('SocketManager initialized for user:', userId);
  }

  getGlobalSocket(): GlobalSocket | null {
    return this.globalSocket;
  }

  async createSystemSocket(
    systemId: string,
    namespace: SocketNamespace,
    additionalConfig?: Partial<SystemSocketConfig>,
  ): Promise<SystemSocket> {
    const socketKey = `${namespace}_${systemId}`;

    // Return existing socket if found
    if (this.systemSockets.has(socketKey)) {
      return this.systemSockets.get(socketKey)!;
    }

    if (!this.userId) {
      throw new Error('SocketManager not initialized. Call initialize() first.');
    }

    const config: SystemSocketConfig = {
      systemId,
      namespace,
      events: ['data_update', 'system_notification', 'user_action'],
      autoConnect: false,
      reconnection: true,
      maxRetries: 3,
      retryDelay: 2000,
      userId: this.userId,
      room: `${namespace}_${systemId}_${this.userId}`,
      debug: process.env.NODE_ENV === 'development',
      ...additionalConfig,
    };

    const systemSocket = new SystemSocket(config);
    this.systemSockets.set(socketKey, systemSocket);

    this.log(`Created system socket: ${socketKey}`);
    return systemSocket;
  }

  async connectSystemSocket(systemId: string, namespace: SocketNamespace): Promise<SystemSocket> {
    const socketKey = `${namespace}_${systemId}`;
    let socket = this.systemSockets.get(socketKey);

    if (!socket) {
      socket = await this.createSystemSocket(systemId, namespace);
    }

    if (!socket.isConnected()) {
      await socket.connect();
      this.log(`Connected system socket: ${socketKey}`);
    }

    return socket;
  }

  disconnectSystemSocket(systemId: string, namespace: SocketNamespace): void {
    const socketKey = `${namespace}_${systemId}`;
    const socket = this.systemSockets.get(socketKey);

    if (socket) {
      socket.disconnect();
      this.systemSockets.delete(socketKey);
      this.log(`Disconnected and removed system socket: ${socketKey}`);
    }
  }

  getSystemSocket(systemId: string, namespace: SocketNamespace): SystemSocket | null {
    const socketKey = `${namespace}_${systemId}`;
    return this.systemSockets.get(socketKey) || null;
  }

  getAllSystemSockets(): Map<string, SystemSocket> {
    return new Map(this.systemSockets);
  }

  disconnectAllSystemSockets(): void {
    this.systemSockets.forEach((socket, key) => {
      socket.disconnect();
      this.log(`Disconnected system socket: ${key}`);
    });
    this.systemSockets.clear();
  }

  async reconnectAll(): Promise<void> {
    // Reconnect global socket
    if (this.globalSocket && !this.globalSocket.isConnected()) {
      try {
        await this.globalSocket.connect();
        this.log('Reconnected global socket');
      } catch (error) {
        this.log('Failed to reconnect global socket:', error);
      }
    }

    // Reconnect system sockets
    const reconnectPromises = Array.from(this.systemSockets.entries()).map(
      async ([key, socket]) => {
        if (!socket.isConnected()) {
          try {
            await socket.connect();
            this.log(`Reconnected system socket: ${key}`);
          } catch (error) {
            this.log(`Failed to reconnect system socket ${key}:`, error);
          }
        }
      },
    );

    await Promise.allSettled(reconnectPromises);
  }

  getConnectionStatus(): {
    global: boolean;
    systems: Record<string, boolean>;
    totalConnected: number;
  } {
    const systems: Record<string, boolean> = {};
    let totalConnected = 0;

    this.systemSockets.forEach((socket, key) => {
      const isConnected = socket.isConnected();
      systems[key] = isConnected;
      if (isConnected) totalConnected++;
    });

    const globalConnected = this.globalSocket?.isConnected() || false;
    if (globalConnected) totalConnected++;

    return {
      global: globalConnected,
      systems,
      totalConnected,
    };
  }

  destroy(): void {
    // Disconnect global socket
    if (this.globalSocket) {
      GlobalSocket.destroyInstance();
      this.globalSocket = null;
    }

    // Disconnect all system sockets
    this.disconnectAllSystemSockets();

    // Reset state
    this.userId = null;
    this.isInitialized = false;

    this.log('SocketManager destroyed');
  }

  private log(message: string, ...args: unknown[]): void {
    if (process.env.NODE_ENV === 'development') {
      console.log(`[SocketManager] ${message}`, ...args);
    }
  }
}
