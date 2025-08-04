import { useState } from "react";
import InputField from "../components/InputField";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Register = () => {
    const [error, setError] = useState("");
    const [form, setForm] = useState({
        user_id: "",
        name: "",
        address: "",
        phone_number: "",
        password: "",
        role: "buyer",
    });
    const navigate = useNavigate();

    const handleChange = e => {
        const { name, value } = e.target;
        setForm(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const res = await axios.post(`${import.meta.env.VITE_API_URL}/api/users/register`, form);

            if (res.status >= 200 && res.status < 300) {
                navigate("/login");
            }
        } catch (err) {
            if (err.response && err.response.data && err.response.data.detail) {
                setError(err.response.data.detail);
            } else {
                setError("Registration failed. Please check your input.");
            }
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100">
            <form onSubmit={handleSubmit} className="bg-white p-6 rounded-md shadow-md w-full max-w-md">
                <h2 className="text-2xl font-bold mb-6">Register</h2>
                {error && <p className="text-red-500 text-sm mb-4">{error}</p>}

                <InputField label="User ID" name="user_id" value={form.user_id} onChange={handleChange} />
                <InputField label="Name" name="name" value={form.name} onChange={handleChange} />
                <InputField label="Address" name="address" value={form.address} onChange={handleChange} />
                <InputField label="Phone Number" name="phone_number" value={form.phone_number} onChange={handleChange} />
                <InputField label="Password" name="password" type="password" value={form.password} onChange={handleChange} />

                <div className="mb-4">
                    <label className="block text-sm font-medium mb-1">Role</label>
                    <select
                        name="role"
                        value={form.role}
                        onChange={handleChange}
                        className="w-full border border-gray-300 rounded-md px-3 py-2"
                    >
                        <option value="buyer">Buyer</option>
                        <option value="seller">Seller</option>
                        <option value="internal">Internal</option>
                    </select>
                </div>

                <button
                    type="submit"
                    className="w-full bg-blue-500 text-white py-2 rounded-md hover:bg-blue-600"
                >
                    Register
                </button>
            </form>
        </div>
    );
};

export default Register;