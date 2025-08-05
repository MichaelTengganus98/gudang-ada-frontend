import { useNavigate } from "react-router-dom";

const Dashboard = ({ user, onLogout }) => {
    const navigate = useNavigate();

    const menuItems = {
        seller: [
            { label: "Seller Product Manager", path: "/seller/products" },
            { label: "Order History (TBD)", path: "/seller/orders" }
        ],
        internal: [
            { label: "Product Manager", path: "/internal/products" }
        ]
    };

    return (
        <div className="p-6 max-w-3xl mx-auto">
            <h2 className="text-2xl font-bold mb-4">Dashboard ({user.role})</h2>
            <div className="grid gap-4">
                {(menuItems[user.role] || []).map((item, idx) => (
                    <button
                        key={idx}
                        onClick={() => navigate(item.path)}
                        className="bg-gray-100 border border-gray-300 p-4 rounded hover:bg-gray-200 text-left"
                    >
                        {item.label}
                    </button>
                ))}
                {(menuItems[user.role] || []).length === 0 && (
                    <p>No menu available for this role.</p>
                )}
                <button
                    onClick={() => onLogout()}
                    className="bg-gray-100 border border-gray-300 p-4 rounded hover:bg-gray-200 text-left"
                >
                    Logout
                </button>
            </div>
        </div>
    );
};

export default Dashboard;