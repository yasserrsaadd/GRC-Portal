// Example 1: Orders System Socket
import { SystemSocket } from '../private/SystemSocket';

export class OrderSocket extends SystemSocket {
  constructor(userId: string) {
    super({
      systemId: 'orders',
      namespace: 'orders',
      events: ['order_update', 'order_status_change', 'new_order'],
      autoConnect: false,
      userId,
      room: `orders_${userId}`,
    });
  }

  // Order-specific methods
  subscribeToOrderUpdates(orderId: string): void {
    this.emit('subscribe_order', { orderId });
  }

  updateOrderStatus(orderId: string, status: string): void {
    this.emit('update_order_status', { orderId, status });
  }

  createOrder(orderData: unknown): void {
    this.emit('create_order', orderData);
  }

  getOrderHistory(filters?: Record<string, unknown>): void {
    this.requestSystemData('order_history', filters);
  }
}

// Example 2: Chat System Socket
export class ChatSocket extends SystemSocket {
  constructor(userId: string, chatRoomId: string) {
    super({
      systemId: chatRoomId,
      namespace: 'chat',
      events: ['message', 'user_joined', 'user_left', 'typing'],
      autoConnect: false,
      userId,
      room: `chat_${chatRoomId}`,
    });
  }

  // Chat-specific methods
  sendMessage(message: string, type: 'text' | 'image' | 'file' = 'text'): void {
    this.emit('send_message', {
      message,
      type,
      timestamp: new Date().toISOString(),
    });
  }

  startTyping(): void {
    this.emit('typing_start', { userId: this.config.userId });
  }

  stopTyping(): void {
    this.emit('typing_stop', { userId: this.config.userId });
  }

  loadChatHistory(limit: number = 50, before?: string): void {
    this.emit('load_history', { limit, before });
  }

  markAsRead(messageId: string): void {
    this.emit('mark_read', { messageId });
  }
}
