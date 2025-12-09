import { storageService } from '@/services/storage';
import { Order } from '@/types';
import { useCallback, useEffect, useState } from 'react';

interface UseOrdersReturn {
  orders: Order[];
  loading: boolean;
  saveOrder: (order: Order) => Promise<void>;
  refreshOrders: () => Promise<void>;
}

export const useOrders = (): UseOrdersReturn => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  const fetchOrders = async () => {
    try {
      setLoading(true);
      const data = await storageService.getOrders();
      setOrders(data);
    } catch (err) {
      console.error('Error fetching orders:', err);
    } finally {
      setLoading(false);
    }
  };

  const saveOrder = async (order: Order) => {
    try {
      await storageService.saveOrder(order);
      await fetchOrders();
    } catch (err) {
      console.error('Error saving order:', err);
      throw err;
    }
  };

  const refreshOrders = useCallback(async () => {
    await fetchOrders();
  }, []);

  useEffect(() => {
    fetchOrders();
  }, []);

  return {
    orders,
    loading,
    saveOrder,
    refreshOrders,
  };
};
