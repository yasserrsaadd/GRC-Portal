'use client';

import React, { useEffect, useState } from 'react';
import { useGlobalSocket } from '../services/sockets/hooks/useGlobalSocket';
import { NotificationData } from '../services/sockets/core/SocketTypes';

interface DashboardLayoutProps {
  children: React.ReactNode;
  userId: string;
}

export default function DashboardLayout({ children, userId }: DashboardLayoutProps) {
  const [notifications, setNotifications] = useState<NotificationData[]>([]);
  const [unreadCount, setUnreadCount] = useState(0);

  const globalSocket = useGlobalSocket({
    userId,
    autoConnect: true,
    onNotification: (data: NotificationData) => {
      // إضافة الإشعار الجديد
      setNotifications(prev => [data, ...prev]);
      setUnreadCount(prev => prev + 1);
      
      // عرض toast notification
      showToast(data);
    },
    onProfileUpdate: (data) => {
      console.log('Profile updated:', data);
      // تحديث بيانات البروفايل في الـ state
    },
    onSystemMessage: (data) => {
      console.log('System message:', data);
      // عرض رسالة النظام
    },
  });

  // طلب الإشعارات غير المقروءة عند التحميل
  useEffect(() => {
    if (globalSocket.isConnected) {
      globalSocket.getUnreadNotifications();
    }
  }, [globalSocket]);

  const showToast = (notification: NotificationData) => {
    // يمكن استخدام مكتبة toast هنا
    console.log('New notification:', notification.message);
  };

  const markAsRead = (notificationId: string) => {
    globalSocket.markNotificationAsRead(notificationId);
    setNotifications(prev => 
      prev.map(n => n.id === notificationId ? { ...n, read: true } : n)
    );
    setUnreadCount(prev => Math.max(0, prev - 1));
  };

  return (
    <div className="dashboard-layout">
      {/* Header with notifications */}
      <header className="flex justify-between items-center p-4 bg-white shadow">
        <h1>Dashboard</h1>
        
        {/* Notification Bell */}
        <div className="relative">
          <button className="relative p-2">
            🔔
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full px-1">
                {unreadCount}
              </span>
            )}
          </button>
        </div>

        {/* Connection Status */}
        <div className="flex items-center gap-2">
          <div className={`w-2 h-2 rounded-full ${
            globalSocket.isConnected ? 'bg-green-500' : 'bg-red-500'
          }`}></div>
          <span className="text-sm">
            {globalSocket.isConnected ? 'متصل' : 'غير متصل'}
          </span>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        {children}
      </main>

      {/* Notifications List (يمكن إخفاؤها/إظهارها) */}
      <div className="fixed top-16 right-4 w-80 max-h-96 overflow-y-auto bg-white shadow-lg rounded-lg">
        {notifications.slice(0, 5).map(notification => (
          <div 
            key={notification.id}
            className={`p-3 border-b cursor-pointer hover:bg-gray-50 ${
              !notification.read ? 'bg-blue-50' : ''
            }`}
            onClick={() => markAsRead(notification.id)}
          >
            <div className="font-medium">{notification.title}</div>
            <div className="text-sm text-gray-600">{notification.message}</div>
            <div className="text-xs text-gray-400 mt-1">
              {new Date(notification.timestamp).toLocaleString('ar-EG')}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
