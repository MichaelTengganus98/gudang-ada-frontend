import { createContext, useContext, useState, useEffect } from "react";
import authAxios from "../utils/authAxios";

const CartContext = createContext();

export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children, user }) => {
    const [cartCount, setCartCount] = useState(0);

    const fetchCartCount = async () => {
        try {
            const res = await authAxios.get("/api/cart/count");
            setCartCount(res.data.count);
        } catch (err) {
            console.error("Failed to fetch cart count", err);
        }
    };

    useEffect(() => {
        if (user?.role === "buyer") {
            fetchCartCount();
        }
    }, [user]);

    return (
        <CartContext.Provider value={{ cartCount, fetchCartCount }}>
            {children}
        </CartContext.Provider>
    );
};
