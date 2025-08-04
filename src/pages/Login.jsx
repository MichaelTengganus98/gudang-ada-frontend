import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import InputField from "../components/InputField";
import axios from "axios";

const Login = () => {
    const [form, setForm] = useState({
        user_id: "",
        password: "",
    });

    const [error, setError] = useState("");
    const navigate = useNavigate();

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        try {
            const res = await axios.post(`${import.meta.env.VITE_API_URL}/api/users/login`, form);
            const token = res.data.access_token;

            localStorage.setItem("token", token);

            const user = await axios.get(`${import.meta.env.VITE_API_URL}/api/users/me`, {
                headers: { Authorization: `Bearer ${token}` },
            });
            localStorage.setItem("user", JSON.stringify(user.data));

            navigate("/dashboard");

        } catch (err) {
            console.error(err);
            setError("Login failed. Check your credentials.");
        }
    };

    useEffect(() => {
        if (localStorage.getItem("token")) {
            navigate("/dashboard");
        }
    }, []);

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100">
            <form onSubmit={handleSubmit} className="bg-white p-6 rounded-md shadow-md w-full max-w-md">
                <h2 className="text-2xl font-bold mb-6">Login</h2>

                {error && <p className="text-red-500 text-sm mb-4">{error}</p>}

                <InputField label="User ID" name="user_id" value={form.user_id} onChange={handleChange} />
                <InputField label="Password" name="password" type="password" value={form.password} onChange={handleChange} />

                <button
                    type="submit"
                    className="w-full bg-blue-500 text-white py-2 rounded-md hover:bg-blue-600"
                >
                    Login
                </button>
                <button
                    type="button"
                    onClick={() => navigate("/register")}
                    className="mt-4 w-full text-blue-500 hover:underline text-sm"
                >
                    Don't have an account? Register
                </button>
            </form>
        </div>
    );
};

export default Login;