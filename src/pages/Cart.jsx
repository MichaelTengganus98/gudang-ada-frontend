import { useState, useEffect } from "react";
import authAxios from "../utils/authAxios";
import { useCart } from "../context/CartContext";

const Cart = () => {
    const { fetchCartCount } = useCart();
    const [cartItems, setCartItems] = useState([]);

    const fetchCart = async () => {
        try {
            const res = await authAxios.get("/api/cart");
            if (res.data && Array.isArray(res.data.cart_products)) {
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

    const handleDelete = async (cartProductId) => {
        try {
            await authAxios.delete(`/api/cart/${cartProductId}`);

            setCartItems((prev) => prev.filter((item) => item.id !== cartProductId));
        } catch (err) {
            console.error("Failed to delete cart product", err);
        }
    };

    const handleCheckout = async () => {
        try {
            const res = await authAxios.post("/api/orders/checkout");
            alert("Checkout successful!");
            setCartItems([]);
            fetchCartCount(); 
        } catch (err) {
            console.error("Checkout failed", err);
            alert("Checkout failed. Please try again.");
        }
    };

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
                                <th className="border px-4 py-2">Action</th>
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
                                        <td className="border px-4 py-2">
                                            <button
                                                onClick={() => handleDelete(item.id)}
                                                className="text-red-600 hover:underline"
                                            >
                                                Delete
                                            </button>
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>

                    <div className="flex justify-between items-center">
                        <div className="text-right font-bold">Total: {total}</div>
                        <button
                            onClick={handleCheckout}
                            className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
                        >
                            Checkout
                        </button>
                    </div>
                </>
            )}
        </div>
    );
};

export default Cart;
