import { Outlet, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

const Layout = ({ onLogout, user }) => {
    const navigate = useNavigate();
    const { cartCount } = useCart();
    return (
        <div className="relative min-h-screen bg-gray-50">
            <div className="fixed top-0 left-0 w-full bg-white shadow p-4 flex justify-between items-center z-50">
                <button
                    onClick={() => navigate("/dashboard")}
                    className="text-blue-600 font-semibold hover:underline"
                >
                    ← Go to Dashboard
                </button>

                {user?.role === "buyer" && (
                    <button
                        onClick={() => navigate("/buyer/cart")}
                        className="text-gray-700 font-medium hover:underline"
                    >
                        🛒 Cart: {cartCount} item{cartCount !== 1 && "s"}
                    </button>
                )}

                <button
                    onClick={() => onLogout()}
                    className="text-red-500 font-semibold hover:underline"
                >
                    Logout
                </button>
            </div>

            <div className="pt-20 px-4">
                <Outlet />
            </div>
        </div>
    );
};

export default Layout;
