import { Outlet, useNavigate, useLocation } from "react-router-dom";

const Layout = ({ onLogout }) => {
    const navigate = useNavigate();

    const handleLogout = () => {
        onLogout();
        navigate("/login");
    };

    return (
        <div className="relative min-h-screen bg-gray-50">
            <div className="fixed top-0 left-0 w-full bg-white shadow p-4 flex justify-between z-50">
                <button
                    onClick={() => navigate("/dashboard")}
                    className="text-blue-600 font-semibold hover:underline"
                >
                    ← Go to Dashboard
                </button>
                <button
                    onClick={handleLogout}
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