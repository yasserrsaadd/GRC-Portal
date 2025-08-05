import { SocketManager } from '../core/SocketManager';
import { SocketNamespace } from '../core/SocketTypes';

/**
 * Create and configure a socket instance with common patterns
 */
export async function createSocketInstance(userId: string) {
  const manager = SocketManager.getInstance();
  await manager.initialize(userId);
  return manager;
}

/**
 * Helper function to create system socket with common configuration
 */
export async function createSystemSocketHelper(
  systemId: string,
  namespace: SocketNamespace,
  userId: string,
  autoConnect: boolean = false
) {
  const manager = SocketManager.getInstance();
  
  if (!manager) {
    throw new Error('Socket manager not initialized');
  }

  const socket = await manager.createSystemSocket(systemId, namespace, {
    events: ['data_update', 'system_notification', 'user_action'],
    autoConnect,
    userId,
  });

  if (autoConnect) {
    await socket.connect();
  }

  return socket;
}

/**
 * Check if socket manager is ready for use
 */
export function isSocketManagerReady(): boolean {
  const manager = SocketManager.getInstance();
  const globalSocket = manager.getGlobalSocket();
  return globalSocket !== null && globalSocket.isConnected();
}

/**
 * Get connection statistics
 */
export function getSocketStatistics() {
  const manager = SocketManager.getInstance();
  return manager.getConnectionStatus();
}

/**
 * Clean shutdown of all sockets
 */
export function shutdownAllSockets(): void {
  const manager = SocketManager.getInstance();
  manager.destroy();
}
