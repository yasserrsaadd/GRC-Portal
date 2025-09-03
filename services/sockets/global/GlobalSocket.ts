import { BaseSocket } from '../core/BaseSocket';
import {
  SocketConfig,
  NotificationData,
  ProfileData,
  SystemMessageData,
  UserStatusData,
} from '../core/SocketTypes';

export class GlobalSocket extends BaseSocket {
  private static instance: GlobalSocket | null = null;
  private userId: string | null = null;

  private constructor(config: SocketConfig) {
    super({
      ...config,
      namespace: 'global',
      autoConnect: false,
      debug: process.env.NODE_ENV === 'development',
    });
  }

  static getInstance(config?: SocketConfig): GlobalSocket {
    if (!GlobalSocket.instance && config) {
      GlobalSocket.instance = new GlobalSocket(config);
    }
    return GlobalSocket.instance!;
  }

  static destroyInstance(): void {
    if (GlobalSocket.instance) {
      GlobalSocket.instance.disconnect();
      GlobalSocket.instance = null;
    }
  }

  async initialize(userId: string): Promise<void> {
    this.userId = userId;
    this.config.room = `user_${userId}`;

    if (!this.isConnected()) {
      await this.connect();
    }
  }

  protected getServerUrl(): string {
    // يمكن تغيير الـ URL حسب البيئة
    const baseUrl = process.env.NEXT_PUBLIC_SOCKET_URL || 'http://localhost:3001';
    return `${baseUrl}/global`;
  }

  protected onConnected(): void {
    super.onConnected();

    if (this.userId) {
      this.emit('user_online', { userId: this.userId });
      this.emit('join_room', { room: `user_${this.userId}` });
    }

    this.log('Global socket connected successfully');
  }

  protected onDisconnected(reason: string): void {
    super.onDisconnected(reason);
    this.log('Global socket disconnected:', reason);
  }

  // Notification methods
  onNotification(callback: (data: NotificationData) => void): void {
    this.on('notification', (data: unknown) => {
      callback(data as NotificationData);
    });
  }

  markNotificationAsRead(notificationId: string): void {
    this.emit('mark_notification_read', { notificationId, userId: this.userId });
  }

  getUnreadNotifications(): void {
    this.emit('get_unread_notifications', { userId: this.userId });
  }

  // Profile methods
  onProfileUpdate(callback: (data: ProfileData) => void): void {
    this.on('profile_update', (data: unknown) => {
      callback(data as ProfileData);
    });
  }

  updateProfile(field: string, value: unknown): void {
    this.emit('update_profile', {
      userId: this.userId,
      field,
      value,
      timestamp: new Date().toISOString(),
    });
  }

  // System messages
  onSystemMessage(callback: (data: SystemMessageData) => void): void {
    this.on('system_message', (data: unknown) => {
      callback(data as SystemMessageData);
    });
  }

  // User status
  onUserStatusChange(callback: (data: UserStatusData) => void): void {
    this.on('user_status', (data: unknown) => {
      callback(data as UserStatusData);
    });
  }

  setUserStatus(status: 'online' | 'away'): void {
    this.emit('set_user_status', {
      userId: this.userId,
      status,
      timestamp: new Date().toISOString(),
    });
  }

  // Typing indicators for global features
  startTyping(context: string): void {
    this.emit('typing_start', { userId: this.userId, context });
  }

  stopTyping(context: string): void {
    this.emit('typing_stop', { userId: this.userId, context });
  }

  onTyping(callback: (data: { userId: string; context: string; isTyping: boolean }) => void): void {
    this.on('user_typing', (data: unknown) => {
      callback(data as { userId: string; context: string; isTyping: boolean });
    });
  }

  // Presence methods
  getUsersOnline(): void {
    this.emit('get_online_users');
  }

  onUsersOnline(callback: (users: string[]) => void): void {
    this.on('users_online', (data: unknown) => {
      callback(data as string[]);
    });
  }
}
