import { storageService } from '@/services/storage';
import { CartContextType, CartItem, Product } from '@/types';
import React, { createContext, ReactNode, useContext, useEffect, useState } from 'react';

const CartContext = createContext<CartContextType | undefined>(undefined);

interface CartProviderProps {
    children: ReactNode;
}

export const CartProvider: React.FC<CartProviderProps> = ({ children }) => {
    const [cart, setCart] = useState<CartItem[]>([]);
    const [isLoaded, setIsLoaded] = useState(false);

    // Load cart from AsyncStorage on mount
    useEffect(() => {
        loadCart();
    }, []);

    // Save cart to AsyncStorage whenever it changes
    useEffect(() => {
        if (isLoaded) {
            storageService.saveCart(cart);
        }
    }, [cart, isLoaded]);

    const loadCart = async () => {
        const savedCart = await storageService.getCart();
        setCart(savedCart);
        setIsLoaded(true);
    };

    const addToCart = (product: Product, quantity: number = 1) => {
        setCart((prevCart) => {
            const existingItemIndex = prevCart.findIndex(
                (item) => item.product.id === product.id
            );

            if (existingItemIndex > -1) {
                // Update quantity if product already exists
                const updatedCart = [...prevCart];
                updatedCart[existingItemIndex].quantity += quantity;
                return updatedCart;
            } else {
                // Add new item
                return [...prevCart, { product, quantity }];
            }
        });
    };

    const removeFromCart = (productId: number) => {
        setCart((prevCart) => prevCart.filter((item) => item.product.id !== productId));
    };

    const updateQuantity = (productId: number, quantity: number) => {
        if (quantity <= 0) {
            removeFromCart(productId);
            return;
        }

        setCart((prevCart) => {
            const updatedCart = prevCart.map((item) =>
                item.product.id === productId ? { ...item, quantity } : item
            );
            return updatedCart;
        });
    };

    const clearCart = async () => {
        setCart([]);
        await storageService.clearCart();
    };

    const getCartTotal = (): number => {
        return cart.reduce((total, item) => {
            return total + item.product.price * item.quantity;
        }, 0);
    };

    const getCartCount = (): number => {
        return cart.reduce((count, item) => count + item.quantity, 0);
    };

    const value: CartContextType = {
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        getCartTotal,
        getCartCount,
    };

    return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

export const useCart = (): CartContextType => {
    const context = useContext(CartContext);
    if (context === undefined) {
        throw new Error('useCart must be used within a CartProvider');
    }
    return context;
};
