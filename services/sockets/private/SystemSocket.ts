import { BaseSocket } from '../core/BaseSocket';
import { SystemSocketConfig, SocketNamespace } from '../core/SocketTypes';

export class SystemSocket extends BaseSocket {
  private systemId: string;
  private namespace: SocketNamespace;

  constructor(config: SystemSocketConfig) {
    super({
      ...config,
      autoConnect: false,
      debug: process.env.NODE_ENV === 'development',
    });
    
    this.systemId = config.systemId;
    this.namespace = config.namespace;
  }

  protected getServerUrl(): string {
    const baseUrl = process.env.NEXT_PUBLIC_SOCKET_URL || 'http://localhost:3001';
    return `${baseUrl}/${this.namespace}`;
  }

  protected onConnected(): void {
    super.onConnected();
    
    // Join system-specific room
    if (this.config.userId) {
      this.emit('join_system', { 
        systemId: this.systemId,
        userId: this.config.userId,
        namespace: this.namespace
      });
    }

    this.log(`${this.namespace} socket connected for system: ${this.systemId}`);
  }

  protected onDisconnected(reason: string): void {
    super.onDisconnected(reason);
    this.log(`${this.namespace} socket disconnected:`, reason);
  }

  // System-specific methods
  joinRoom(roomId: string): void {
    this.emit('join_room', { 
      room: roomId,
      systemId: this.systemId,
      userId: this.config.userId
    });
  }

  leaveRoom(roomId: string): void {
    this.emit('leave_room', { 
      room: roomId,
      systemId: this.systemId,
      userId: this.config.userId
    });
  }

  sendSystemMessage(type: string, data: unknown): void {
    this.emit('system_message', {
      type,
      data,
      systemId: this.systemId,
      userId: this.config.userId,
      timestamp: new Date().toISOString()
    });
  }

  requestSystemData(dataType: string, filters?: Record<string, unknown>): void {
    this.emit('request_data', {
      dataType,
      filters,
      systemId: this.systemId,
      userId: this.config.userId
    });
  }

  updateSystemData(dataType: string, data: unknown): void {
    this.emit('update_data', {
      dataType,
      data,
      systemId: this.systemId,
      userId: this.config.userId,
      timestamp: new Date().toISOString()
    });
  }

  getSystemId(): string {
    return this.systemId;
  }

  getNamespace(): SocketNamespace {
    return this.namespace;
  }
}
