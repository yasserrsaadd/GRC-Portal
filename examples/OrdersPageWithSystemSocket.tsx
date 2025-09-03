'use client';

import React, { useState } from 'react';
import { useSystemSocket } from '../services/sockets/hooks/useSystemSocket';

interface OrderPageProps {
  userId: string;
}

interface Order {
  id: string;
  status: string;
  total: number;
  items: string[];
  createdAt: string;
}

export default function OrdersPage({ userId }: OrderPageProps) {
  const [orders, setOrders] = useState<Order[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // استخدام System Socket للطلبات
  const orderSocket = useSystemSocket({
    systemId: 'orders',
    namespace: 'orders',
    autoConnect: true,
    events: ['order_update', 'order_status_change', 'new_order'],
    onConnect: () => {
      console.log('Orders socket connected');
      // طلب بيانات الطلبات عند الاتصال
      orderSocket.requestSystemData('user_orders');
    },
    onDisconnect: (reason) => {
      console.log('Orders socket disconnected:', reason);
    },
    onDataUpdate: (data: unknown) => {
      const orderData = data as { type: string; orders?: Order[]; [key: string]: unknown };
      console.log('Orders data updated:', orderData);
      if (orderData.type === 'user_orders' && orderData.orders) {
        setOrders(orderData.orders);
        setIsLoading(false);
      }
    },
    onSystemNotification: (data: unknown) => {
      const notificationData = data as {
        type: string;
        orderId?: string;
        newStatus?: string;
        [key: string]: unknown;
      };
      console.log('Order notification:', notificationData);
      // تحديث الطلب المحدد
      if (
        notificationData.type === 'order_status_change' &&
        notificationData.orderId &&
        notificationData.newStatus
      ) {
        setOrders((prev) =>
          prev.map((order) =>
            order.id === notificationData.orderId
              ? { ...order, status: notificationData.newStatus! }
              : order,
          ),
        );
      }
    },
  });

  // طلب تحديث حالة طلب
  const updateOrderStatus = (orderId: string, newStatus: string) => {
    orderSocket.updateSystemData('order_status', {
      orderId,
      status: newStatus,
      timestamp: new Date().toISOString(),
    });
  };

  // إنشاء طلب جديد
  const createNewOrder = (orderData: Omit<Order, 'id' | 'createdAt'>) => {
    orderSocket.sendSystemMessage('create_order', {
      ...orderData,
      userId,
      createdAt: new Date().toISOString(),
    });
  };

  // الاشتراك في تحديثات طلب محدد
  const subscribeToOrder = (orderId: string) => {
    orderSocket.joinRoom(`order_${orderId}`);
    orderSocket.emit('subscribe_order_updates', { orderId });
  };

  return (
    <div className="orders-page p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">طلباتي</h1>

        {/* Connection Status */}
        <div className="flex items-center gap-2">
          <div
            className={`w-2 h-2 rounded-full ${
              orderSocket.isConnected ? 'bg-green-500' : 'bg-red-500'
            }`}
          ></div>
          <span className="text-sm">
            {orderSocket.isConnected ? 'متصل بنظام الطلبات' : 'غير متصل'}
          </span>
        </div>
      </div>

      {/* Orders List */}
      {isLoading ? (
        <div className="text-center py-8">جاري تحميل الطلبات...</div>
      ) : (
        <div className="grid gap-4">
          {orders.map((order) => (
            <div key={order.id} className="bg-white p-4 rounded-lg shadow border">
              <div className="flex justify-between items-start mb-2">
                <h3 className="font-medium">طلب رقم: {order.id}</h3>
                <span
                  className={`px-2 py-1 rounded text-sm ${
                    order.status === 'completed'
                      ? 'bg-green-100 text-green-800'
                      : order.status === 'pending'
                        ? 'bg-yellow-100 text-yellow-800'
                        : 'bg-gray-100 text-gray-800'
                  }`}
                >
                  {order.status}
                </span>
              </div>

              <div className="text-gray-600 mb-2">المجموع: {order.total} جنيه</div>

              <div className="text-sm text-gray-500 mb-3">العناصر: {order.items.join(', ')}</div>

              <div className="flex gap-2">
                <button
                  onClick={() => subscribeToOrder(order.id)}
                  className="px-3 py-1 bg-blue-500 text-white rounded text-sm"
                >
                  تتبع الطلب
                </button>

                {order.status === 'pending' && (
                  <button
                    onClick={() => updateOrderStatus(order.id, 'cancelled')}
                    className="px-3 py-1 bg-red-500 text-white rounded text-sm"
                  >
                    إلغاء الطلب
                  </button>
                )}
              </div>

              <div className="text-xs text-gray-400 mt-2">
                تاريخ الإنشاء: {new Date(order.createdAt).toLocaleString('ar-EG')}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Create New Order Button */}
      <button
        onClick={() =>
          createNewOrder({
            status: 'pending',
            total: 100,
            items: ['منتج 1', 'منتج 2'],
          })
        }
        className="fixed bottom-6 right-6 bg-green-500 text-white p-4 rounded-full shadow-lg"
      >
        + طلب جديد
      </button>
    </div>
  );
}
