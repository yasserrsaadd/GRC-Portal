// Core exports
export { BaseSocket } from './core/BaseSocket';
export { SocketManager } from './core/SocketManager';
export * from './core/SocketTypes';

// Socket implementations
export { GlobalSocket } from './global/GlobalSocket';
export { SystemSocket } from './private/SystemSocket';

// React hooks
export { useGlobalSocket } from './hooks/useGlobalSocket';
export { useSystemSocket } from './hooks/useSystemSocket';

// React providers
export { SocketProvider, useSocket } from './providers/SocketProvider';

// Utility function for easy socket setup
export { createSocketInstance } from './utils/socketUtils';
