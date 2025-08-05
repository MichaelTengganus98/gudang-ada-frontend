import { useEffect, useState } from "react";
import axios from "axios";

const ProductManager = ({ user }) => {
    const [products, setProducts] = useState([]);
    const [form, setForm] = useState({ name: "", description: "", image_url: "" });
    const [editingId, setEditingId] = useState(null);

    const fetchProducts = async () => {
        try {
            const token = localStorage.getItem("token");
            const res = await axios.get(`${import.meta.env.VITE_API_URL}/api/products`, {
                headers: { Authorization: `Bearer ${token}` },
            });
            setProducts(res.data);
        } catch (err) {
            console.error("Error fetching products", err);
        }
    };

    useEffect(() => {
        fetchProducts();
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        const token = localStorage.getItem("token");
        try {
            if (editingId) {
                await axios.put(
                    `${import.meta.env.VITE_API_URL}/api/products/${editingId}`,
                    form,
                    { headers: { Authorization: `Bearer ${token}` } }
                );
            } else {
                await axios.post(`${import.meta.env.VITE_API_URL}/api/products`, form, {
                    headers: { Authorization: `Bearer ${token}` },
                });
            }
            setForm({ name: "", description: "", image_url: "" });
            setEditingId(null);
            fetchProducts();
        } catch (err) {
            console.error("Error saving product", err);
        }
    };

    const handleEdit = (product) => {
        setForm({
            name: product.name,
            description: product.description,
            image_url: product.image_url,
        });
        setEditingId(product.id);
    };

    const handleDelete = async (id) => {
        const token = localStorage.getItem("token");
        try {
            await axios.delete(`${import.meta.env.VITE_API_URL}/api/products/${id}`, {
                headers: { Authorization: `Bearer ${token}` },
            });
            fetchProducts();
        } catch (err) {
            console.error("Error deleting product", err);
        }
    };

    return (
        <div className="p-8">
            <h1 className="text-2xl font-bold mb-4">Product Master Manager</h1>

            <form onSubmit={handleSubmit} className="space-y-4 mb-8">
                <div>
                    <label className="block">Product Name</label>
                    <input
                        type="text"
                        className="border p-2 w-full"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        required
                    />
                </div>
                <div>
                    <label className="block">Description</label>
                    <input
                        type="text"
                        className="border p-2 w-full"
                        value={form.description}
                        onChange={(e) => setForm({ ...form, description: e.target.value })}
                        required
                    />
                </div>
                <div>
                    <label className="block">Image URL</label>
                    <input
                        type="text"
                        className="border p-2 w-full"
                        value={form.image_url}
                        onChange={(e) => setForm({ ...form, image_url: e.target.value })}
                    />
                </div>
                <button
                    type="submit"
                    className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
                >
                    {editingId ? "Update Product" : "Add Product"}
                </button>
            </form>

            <table className="w-full border-collapse border">
                <thead>
                    <tr className="bg-gray-200">
                        <th className="border px-4 py-2">Name</th>
                        <th className="border px-4 py-2">Description</th>
                        <th className="border px-4 py-2">Image</th>
                        <th className="border px-4 py-2">Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {products.map((p) => (
                        <tr key={p.id}>
                            <td className="border px-4 py-2">{p.name}</td>
                            <td className="border px-4 py-2">{p.description}</td>
                            <td className="border px-4 py-2">
                                {p.image_url ? (
                                    <img src={p.image_url} alt={p.name} className="h-12 object-cover" />
                                ) : (
                                    "N/A"
                                )}
                            </td>
                            <td className="border px-4 py-2 space-x-2">
                                <button
                                    onClick={() => handleEdit(p)}
                                    className="bg-yellow-400 text-white px-2 py-1 rounded"
                                >
                                    Edit
                                </button>
                                <button
                                    onClick={() => handleDelete(p.id)}
                                    className="bg-red-500 text-white px-2 py-1 rounded"
                                >
                                    Delete
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default ProductManager;
