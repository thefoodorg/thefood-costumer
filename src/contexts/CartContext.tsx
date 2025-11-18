import React, {
  createContext,
  useContext,
  useState,
  useCallback,
  ReactNode,
  useEffect,
} from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Product } from "@service/ProductService";

const CART_STORAGE_KEY = "@cart_items";

export interface CartItem {
  product: Product;
  quantity: number;
  total: number;
}

interface CartContextType {
  items: CartItem[];
  addItem: (product: Product, quantity?: number) => void;
  removeItem: (productId: number) => void;
  updateQuantity: (productId: number, quantity: number) => void;
  decreaseQuantity: (productId: number) => void;
  clearCart: () => void;
  getSubtotal: () => number;
  getTotalItems: () => number;
  getVendorId: () => number | null;
  isEmpty: boolean;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

interface CartProviderProps {
  children: ReactNode;
}

export const CartProvider: React.FC<CartProviderProps> = ({ children }) => {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  // Carregar carrinho do AsyncStorage
  useEffect(() => {
    const loadCart = async () => {
      try {
        const savedCart = await AsyncStorage.getItem(CART_STORAGE_KEY);
        if (savedCart) {
          setItems(JSON.parse(savedCart));
        }
      } catch (error) {
        console.error("Erro ao carregar carrinho:", error);
      } finally {
        setIsLoaded(true);
      }
    };
    loadCart();
  }, []);

  // Salvar carrinho no AsyncStorage sempre que items mudar
  useEffect(() => {
    if (isLoaded) {
      const saveCart = async () => {
        try {
          await AsyncStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
        } catch (error) {
          console.error("Erro ao salvar carrinho:", error);
        }
      };
      saveCart();
    }
  }, [items, isLoaded]);

  const addItem = useCallback((product: Product, quantity: number = 1) => {
    setItems((prev) => {
      const existingItem = prev.find((item) => item.product.id === product.id);

      if (existingItem) {
        return prev.map((item) =>
          item.product.id === product.id
            ? {
                ...item,
                quantity: item.quantity + quantity,
                total:
                  (item.quantity + quantity) *
                  (typeof product.price === "string"
                    ? parseFloat(product.price)
                    : product.price),
              }
            : item
        );
      }

      const price =
        typeof product.price === "string"
          ? parseFloat(product.price)
          : product.price;
      return [
        ...prev,
        {
          product,
          quantity,
          total: quantity * price,
        },
      ];
    });
  }, []);

  const removeItem = useCallback((productId: number) => {
    setItems((prev) => prev.filter((item) => item.product.id !== productId));
  }, []);

  const updateQuantity = useCallback(
    (productId: number, quantity: number) => {
      if (quantity <= 0) {
        removeItem(productId);
        return;
      }

      setItems((prev) =>
        prev.map((item) =>
          item.product.id === productId
            ? {
                ...item,
                quantity,
                total:
                  quantity *
                  (typeof item.product.price === "string"
                    ? parseFloat(item.product.price)
                    : item.product.price),
              }
            : item
        )
      );
    },
    [removeItem]
  );

  const decreaseQuantity = useCallback((productId: number) => {
    setItems((prev) =>
      prev.map((item) => {
        if (item.product.id === productId) {
          const newQuantity = item.quantity - 1;
          if (newQuantity <= 0) {
            return null; // Será filtrado abaixo
          }
          const price = typeof item.product.price === "string"
            ? parseFloat(item.product.price)
            : item.product.price;
          return {
            ...item,
            quantity: newQuantity,
            total: newQuantity * price,
          };
        }
        return item;
      }).filter(Boolean) as CartItem[]
    );
  }, []);

  const clearCart = useCallback(async () => {
    setItems([]);
    try {
      await AsyncStorage.removeItem(CART_STORAGE_KEY);
    } catch (error) {
      console.error("Erro ao limpar carrinho:", error);
    }
  }, []);

  const getSubtotal = useCallback(() => {
    return items.reduce((sum, item) => sum + item.total, 0);
  }, [items]);

  const getTotalItems = useCallback(() => {
    return items.reduce((sum, item) => sum + item.quantity, 0);
  }, [items]);

  const getVendorId = useCallback(() => {
    return items.length > 0 ? items[0].product.vendors_id : null;
  }, [items]);

  const value: CartContextType = {
    items,
    addItem,
    removeItem,
    updateQuantity,
    decreaseQuantity,
    clearCart,
    getSubtotal,
    getTotalItems,
    getVendorId,
    isEmpty: items.length === 0,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

export const useCart = (): CartContextType => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
};
