import { createContext, useContext, useState } from "react";

const CartContext = createContext(null);

export const CartProvider = ({ children }) => {
    const [items, setItems] = useState([]);

    const addItem = (product) => {
        setItems((currentItems) => {
            const existingItem = currentItems.find((item) => item.id === product.id);

            if (existingItem) {
                return currentItems.map((item) =>
                    item.id === product.id
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                );
            }

            return [...currentItems, { ...product, quantity: 1 }];
        });
    };

    const updateQuantity = (productId, quantity) => {
        setItems((currentItems) =>
            currentItems.flatMap((item) => {
                if (item.id !== productId) return [item];
                if (quantity <= 0) return [];
                return [{ ...item, quantity }];
            })
        );
    };

    const removeItem = (productId) => {
        setItems((currentItems) =>
            currentItems.filter((item) => item.id !== productId)
        );
    };

    const itemCount = items.reduce((total, item) => total + item.quantity, 0);
    const subtotal = items.reduce(
        (total, item) => total + item.price * item.quantity,
        0
    );

    return (
        <CartContext.Provider
            value={{
                items,
                itemCount,
                subtotal,
                addItem,
                updateQuantity,
                removeItem,
            }}
        >
            {children}
        </CartContext.Provider>
    );
};

export const useCart = () => {
    const cart = useContext(CartContext);
    if (!cart) {
        throw new Error("useCart must be used within a CartProvider.");
    }
    return cart;
};
