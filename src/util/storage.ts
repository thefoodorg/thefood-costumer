import AsyncStorage from '@react-native-async-storage/async-storage';
import { STORAGE_KEYS } from '@constants/storageKeys';

export const storage = {
  async setToken(token: string) {
    await AsyncStorage.setItem(STORAGE_KEYS.TOKEN, token);
  },

  async getToken(): Promise<string | null> {
    return await AsyncStorage.getItem(STORAGE_KEYS.TOKEN);
  },

  async setUser(user: any) {
    await AsyncStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
  },

  async getUser(): Promise<any | null> {
    const userData = await AsyncStorage.getItem(STORAGE_KEYS.USER);
    return userData ? JSON.parse(userData) : null;
  },

  async setCart(cart: any) {
    await AsyncStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(cart));
  },

  async getCart(): Promise<any | null> {
    const cartData = await AsyncStorage.getItem(STORAGE_KEYS.CART);
    return cartData ? JSON.parse(cartData) : null;
  },

  async clearAuth() {
    await AsyncStorage.multiRemove([STORAGE_KEYS.TOKEN, STORAGE_KEYS.USER]);
  },

  async clearAll() {
    await AsyncStorage.clear();
  },
};