import { io, Socket } from 'socket.io-client';
import { BaseSocketInterface, SocketConfig, SocketState, SocketEventHandler } from './SocketTypes';

export abstract class BaseSocket implements BaseSocketInterface {
  protected socket: Socket | null = null;
  protected config: SocketConfig;
  protected state: SocketState;
  protected eventHandlers: Map<string, SocketEventHandler[]> = new Map();
  protected reconnectTimer: NodeJS.Timeout | null = null;

  constructor(config: SocketConfig) {
    this.config = {
      reconnection: true,
      maxRetries: 5,
      retryDelay: 3000,
      debug: false,
      ...config,
    };

    this.state = {
      isConnected: false,
      isConnecting: false,
      error: null,
      retryCount: 0,
      lastConnected: null,
    };
  }

  async connect(): Promise<void> {
    if (this.state.isConnected || this.state.isConnecting) {
      this.log('Already connected or connecting');
      return;
    }

    this.setState({ isConnecting: true, error: null });

    try {
      const serverUrl = this.getServerUrl();
      this.socket = io(serverUrl, {
        autoConnect: false,
        reconnection: this.config.reconnection,
        reconnectionAttempts: this.config.maxRetries,
        reconnectionDelay: this.config.retryDelay,
      });

      this.setupBaseEventHandlers();
      this.socket.connect();

      // Wait for connection
      await new Promise<void>((resolve, reject) => {
        const timeout = setTimeout(() => {
          reject(new Error('Connection timeout'));
        }, 10000);

        this.socket!.once('connect', () => {
          clearTimeout(timeout);
          resolve();
        });

        this.socket!.once('connect_error', (error) => {
          clearTimeout(timeout);
          reject(error);
        });
      });
    } catch (error) {
      this.handleConnectionError(error);
      throw error;
    }
  }

  disconnect(): void {
    if (this.reconnectTimer) {
      clearTimeout(this.reconnectTimer);
      this.reconnectTimer = null;
    }

    if (this.socket) {
      this.socket.disconnect();
      this.socket = null;
    }

    this.setState({
      isConnected: false,
      isConnecting: false,
      error: null,
    });

    this.log('Disconnected');
  }

  emit(event: string, data?: unknown): void {
    if (!this.socket || !this.state.isConnected) {
      this.log(`Cannot emit '${event}': Socket not connected`);
      return;
    }

    this.socket.emit(event, data);
    this.log(`Emitted '${event}':`, data);
  }

  on(event: string, callback: (data: unknown) => void): void {
    if (!this.eventHandlers.has(event)) {
      this.eventHandlers.set(event, []);
    }

    this.eventHandlers.get(event)!.push({ event, callback });

    if (this.socket) {
      this.socket.on(event, callback);
    }
  }

  off(event: string, callback?: (data: unknown) => void): void {
    if (callback) {
      const handlers = this.eventHandlers.get(event) || [];
      const index = handlers.findIndex((h) => h.callback === callback);
      if (index > -1) {
        handlers.splice(index, 1);
      }
    } else {
      this.eventHandlers.delete(event);
    }

    if (this.socket) {
      if (callback) {
        this.socket.off(event, callback);
      } else {
        this.socket.off(event);
      }
    }
  }

  once(event: string, callback: (data: unknown) => void): void {
    if (this.socket) {
      this.socket.once(event, callback);
    }
  }

  getState(): SocketState {
    return { ...this.state };
  }

  isConnected(): boolean {
    return this.state.isConnected;
  }

  protected abstract getServerUrl(): string;

  protected setupBaseEventHandlers(): void {
    if (!this.socket) return;

    this.socket.on('connect', () => {
      this.setState({
        isConnected: true,
        isConnecting: false,
        error: null,
        retryCount: 0,
        lastConnected: new Date(),
      });

      this.log('Connected successfully');
      this.onConnected();
    });

    this.socket.on('disconnect', (reason) => {
      this.setState({
        isConnected: false,
        isConnecting: false,
      });

      this.log('Disconnected:', reason);
      this.onDisconnected(reason);

      if (this.config.reconnection && reason !== 'io client disconnect') {
        this.scheduleReconnect();
      }
    });

    this.socket.on('connect_error', (error) => {
      this.handleConnectionError(error);
    });

    // Re-register event handlers
    this.reattachEventHandlers();
  }

  protected reattachEventHandlers(): void {
    if (!this.socket) return;

    this.eventHandlers.forEach((handlers, event) => {
      handlers.forEach((handler) => {
        this.socket!.on(event, handler.callback);
      });
    });
  }

  protected onConnected(): void {
    // Override in subclasses
    if (this.config.room) {
      this.emit('join_room', { room: this.config.room });
    }
  }

  protected onDisconnected(reason: string): void {
    // Override in subclasses
    this.log('Socket disconnected:', reason);
  }

  protected scheduleReconnect(): void {
    if (this.state.retryCount >= (this.config.maxRetries || 5)) {
      this.setState({ error: 'Max reconnection attempts reached' });
      this.log('Max reconnection attempts reached');
      return;
    }

    const delay = this.config.retryDelay || 3000;
    this.log(`Scheduling reconnect in ${delay}ms`);

    this.reconnectTimer = setTimeout(() => {
      this.setState({ retryCount: this.state.retryCount + 1 });
      this.connect().catch((error) => {
        this.log('Reconnection failed:', error);
      });
    }, delay);
  }

  protected handleConnectionError(error: unknown): void {
    this.setState({
      isConnected: false,
      isConnecting: false,
      error: error instanceof Error ? error.message : 'Connection failed',
    });

    this.log('Connection error:', error);
  }

  protected setState(updates: Partial<SocketState>): void {
    this.state = { ...this.state, ...updates };
  }

  protected log(message: string, ...args: unknown[]): void {
    if (this.config.debug) {
      console.log(`[${this.constructor.name}] ${message}`, ...args);
    }
  }
}
