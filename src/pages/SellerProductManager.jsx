import { useEffect, useState } from "react";
import authAxios from "../utils/authAxios";

const SellerProductManager = ({ user }) => {
    const [productsMaster, setProductsMaster] = useState([]);
    const [products, setProducts] = useState([]);
    const [form, setForm] = useState({
        product_id: "",
        quantity: "",
        price: ""
    });
    const [editingId, setEditingId] = useState(null);
    const [error, setError] = useState("");

    const fetchProducts = async () => {
        try {
            const res = await authAxios.get(`/api/seller-products/${user.id}`);
            setProducts(res.data);
        } catch (err) {
            console.error("Failed to fetch products", err);
            setError("Failed to fetch products");
        }
    };

    const fetchProductMaster = async () => {
        try {
            const res = await authAxios.get("/api/products");
            setProductsMaster(res.data);
        } catch (err) {
            console.error("Failed to fetch product master", err);
            setError("Failed to fetch product list");
        }
    };

    useEffect(() => {
        fetchProducts();
        fetchProductMaster();
    }, []);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const payload = {
                product_id: parseInt(form.product_id),
                quantity: parseInt(form.quantity),
                price: parseInt(form.price),
                seller_id: user.id,
            };
            if (editingId) {
                await authAxios.put(`/api/seller-products/${editingId}`, payload);
            } else {
                await authAxios.post(`/api/seller-products`, payload);
            }
            setForm({ product_id: "", quantity: "", price: "" });
            setEditingId(null);
            fetchProducts();
        } catch (err) {
            setError("Failed to save product");
        }
    };

    const handleEdit = (product) => {
        setForm({
            product_id: product.product_id,
            quantity: product.quantity,
            price: product.price
        });
        setEditingId(product.id);
    };

    const handleDelete = async (id) => {
        try {
            await axios.delete(`${import.meta.env.VITE_API_URL}/api/seller-products/${id}`);
            fetchProducts();
        } catch (err) {
            setError("Failed to delete product");
        }
    };

    return (
        <div className="p-6 max-w-4xl mx-auto">
            <h2 className="text-2xl font-bold mb-4">Seller Product Management</h2>

            {error && <p className="text-red-500 mb-2">{error}</p>}

            <form onSubmit={handleSubmit} className="bg-white shadow p-4 rounded mb-6">
                <div className="grid grid-cols-3 gap-4 mb-4">
                    <select
                        name="product_id"
                        value={form.product_id}
                        onChange={handleChange}
                        className="border p-2 rounded"
                        required
                    >
                        <option value="">Select Product</option>
                        {productsMaster.map(p => (
                            <option key={p.id} value={p.id}>
                                {p.name} (ID: {p.id})
                            </option>
                        ))}
                    </select>

                    <input
                        type="number"
                        name="quantity"
                        placeholder="Quantity"
                        value={form.quantity}
                        onChange={handleChange}
                        className="border p-2 rounded"
                        required
                    />
                    <input
                        type="number"
                        name="price"
                        placeholder="Price"
                        value={form.price}
                        onChange={handleChange}
                        className="border p-2 rounded"
                        required
                    />
                </div>
                <button
                    type="submit"
                    className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
                >
                    {editingId ? "Update" : "Add"} Product
                </button>
            </form>

            <table className="w-full border-collapse bg-white shadow">
                <thead>
                    <tr className="bg-gray-100">
                        <th className="border p-2">ID</th>
                        <th className="border p-2">Product</th>
                        <th className="border p-2">Quantity</th>
                        <th className="border p-2">Price</th>
                        <th className="border p-2">Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {products.map(prod => (
                        <tr key={prod.id}>
                            <td className="border p-2 text-center">{prod.id}</td>
                            <td className="border p-2">
                                <div className="flex items-center gap-2">
                                    <img
                                        src={prod.product?.image_url}
                                        alt={prod.product?.name}
                                        className="w-12 h-12 object-cover rounded"
                                    />
                                    <div>
                                        <div className="font-semibold">{prod.product?.name}</div>
                                        <div className="text-sm text-gray-500">{prod.product?.description}</div>
                                    </div>
                                </div>
                            </td>
                            <td className="border p-2 text-center">{prod.quantity}</td>
                            <td className="border p-2 text-center">{prod.price}</td>
                            <td className="border p-2 text-center">
                                <button
                                    onClick={() => handleEdit(prod)}
                                    className="text-blue-500 hover:underline mr-2"
                                >
                                    Edit
                                </button>
                                <button
                                    onClick={() => handleDelete(prod.id)}
                                    className="text-red-500 hover:underline"
                                >
                                    Delete
                                </button>
                            </td>
                        </tr>
                    ))}
                    {products.length === 0 && (
                        <tr>
                            <td colSpan="5" className="text-center p-4">No products found.</td>
                        </tr>
                    )}
                </tbody>
            </table>

        </div>
    );
};

export default SellerProductManager;
