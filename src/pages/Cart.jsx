import { useState, useEffect } from "react";
import authAxios from "../utils/authAxios";

const Cart = () => {
    const [cartItems, setCartItems] = useState([]);
    const fetchCart = async () => {
        try {
            const res = await authAxios.get("/api/cart");
            if (
                res.data &&
                Array.isArray(res.data.cart_products)
            ) {
                setCartItems(res.data.cart_products);
            } else {
                console.warn("Unexpected cart response format", res);
                setCartItems([]);
            }
        } catch (err) {
            if (err.response) {
                console.error("API error:", err.response.status, err.response.data);
            } else if (err.request) {
                console.error("Network error: No response from server", err.request);
            } else {
                console.error("Unexpected error", err.message);
            }
            setCartItems([]);
        }
    };

    useEffect(() => {
        fetchCart();
    }, []);

    const total = cartItems.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    return (
        <div className="p-6">
            <h1 className="text-2xl font-bold mb-4">Cart</h1>
            {cartItems.length === 0 ? (
                <p>Your cart is empty.</p>
            ) : (
                <>
                    <table className="w-full table-auto border border-gray-200 mb-4">
                        <thead>
                            <tr className="bg-gray-100">
                                <th className="border px-4 py-2">Image</th>
                                <th className="border px-4 py-2">Product</th>
                                <th className="border px-4 py-2">Price</th>
                                <th className="border px-4 py-2">Quantity</th>
                                <th className="border px-4 py-2">Subtotal</th>
                            </tr>
                        </thead>
                        <tbody>
                            {cartItems.map((item) => {
                                const product = item.seller_product?.product;
                                return (
                                    <tr key={item.id}>
                                        <td className="border px-4 py-2">
                                            {product?.image_url && (
                                                <img src={product.image_url} alt={product.name} className="w-16 h-16 object-cover" />
                                            )}
                                        </td>
                                        <td className="border px-4 py-2">{product?.name || "Unnamed Product"}</td>
                                        <td className="border px-4 py-2">{item.price}</td>
                                        <td className="border px-4 py-2">{item.quantity}</td>
                                        <td className="border px-4 py-2">{item.price * item.quantity}</td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>

                    <div className="text-right font-bold">Total: {total}</div>
                </>
            )}
        </div>
    );
};

export default Cart;
