import { STORAGE_KEYS } from '@/constants/api';
import { CartItem, Order } from '@/types';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const storageService = {
  /**
   * Save cart to AsyncStorage
   */
  async saveCart(cart: CartItem[]): Promise<void> {
    try {
      const jsonValue = JSON.stringify(cart);
      await AsyncStorage.setItem(STORAGE_KEYS.CART, jsonValue);
    } catch (error) {
      console.error('Error saving cart:', error);
      throw error;
    }
  },

  /**
   * Get cart from AsyncStorage
   */
  async getCart(): Promise<CartItem[]> {
    try {
      const jsonValue = await AsyncStorage.getItem(STORAGE_KEYS.CART);
      return jsonValue != null ? JSON.parse(jsonValue) : [];
    } catch (error) {
      console.error('Error getting cart:', error);
      return [];
    }
  },

  /**
   * Clear cart from AsyncStorage
   */
  async clearCart(): Promise<void> {
    try {
      await AsyncStorage.removeItem(STORAGE_KEYS.CART);
    } catch (error) {
      console.error('Error clearing cart:', error);
      throw error;
    }
  },

  /**
   * Save order to AsyncStorage
   */
  async saveOrder(order: Order): Promise<void> {
    try {
      const existingOrders = await this.getOrders();
      const updatedOrders = [order, ...existingOrders];
      const jsonValue = JSON.stringify(updatedOrders);
      await AsyncStorage.setItem(STORAGE_KEYS.ORDERS, jsonValue);
    } catch (error) {
      console.error('Error saving order:', error);
      throw error;
    }
  },

  /**
   * Get all orders from AsyncStorage
   */
  async getOrders(): Promise<Order[]> {
    try {
      const jsonValue = await AsyncStorage.getItem(STORAGE_KEYS.ORDERS);
      return jsonValue != null ? JSON.parse(jsonValue) : [];
    } catch (error) {
      console.error('Error getting orders:', error);
      return [];
    }
  },
};
