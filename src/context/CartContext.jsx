import React, { createContext, useState, useContext } from 'react';

const CartContext = createContext();

export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
    const [isCartOpen, setIsCartOpen] = useState(false);

    // Dummy data matching the screenshot
    const [cartItems, setCartItems] = useState([
        {
            id: 1,
            name: "Yellow Blouse",
            price: 30.00,
            image: "https://images.unsplash.com/photo-1532453288672-3a27e9be9efd?w=200",
            quantity: 1
        },
        {
            id: 2,
            name: "Yellow Blouse",
            price: 30.00,
            image: "https://images.unsplash.com/photo-1532453288672-3a27e9be9efd?w=200",
            quantity: 1
        },
        {
            id: 3,
            name: "Yellow Blouse",
            price: 30.00,
            image: "https://images.unsplash.com/photo-1532453288672-3a27e9be9efd?w=200",
            quantity: 1
        }
    ]);

    const toggleCart = () => {
        setIsCartOpen(!isCartOpen);
    };

    const removeItem = (id) => {
        setCartItems(cartItems.filter(item => item.id !== id));
    };

    const cartTotal = cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);

    return (
        <CartContext.Provider value={{
            isCartOpen,
            setIsCartOpen,
            toggleCart,
            cartItems,
            removeItem,
            cartTotal
        }}>
            {children}
        </CartContext.Provider>
    );
};
