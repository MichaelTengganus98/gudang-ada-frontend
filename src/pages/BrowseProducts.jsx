import { useState, useEffect } from "react";
import authAxios from "../utils/authAxios";
import { useCart } from "../context/CartContext";

const BrowseProducts = () => {
  const { fetchCartCount } = useCart();
  const [products, setProducts] = useState([]);
  const [query, setQuery] = useState("");
  const [sellerFilter, setSellerFilter] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantities, setQuantities] = useState({});

  const fetchProducts = async (q = "", sellerId = null) => {
    setLoading(true);
    try {
      const res = await authAxios.get("/api/browse", {
        params: {
          query: q || undefined,
          seller_id: sellerId || undefined,
        },
      });
      const data = res.data;
      setProducts(data);
    } catch (err) {
      console.error("Failed to fetch products", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts(query, sellerFilter?.id);
  }, [sellerFilter]);

  const handleSearch = (e) => {
    e.preventDefault();
    fetchProducts(query, sellerFilter?.id);
  };

  const resetSellerFilter = () => {
    setSellerFilter(null);
    fetchProducts(query, sellerFilter?.id);
  };

  const filterBySeller = (seller) => {
    setQuery("");
    setSellerFilter(seller);
  };

  const handleQuantityChange = (productId, value) => {
    setQuantities((prev) => ({ ...prev, [productId]: parseInt(value) || 1 }));
  };

  const handleAddToCart = async (product) => {
    const quantity = quantities[product.product_id] || 1;
    try {
      await authAxios.post("/api/cart", {
        seller_product_id: product.seller_product_id,
        quantity,
      });
      alert("Added to cart");
      fetchCartCount(); 
    } catch (err) {
      console.error("Failed to add to cart", err);
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">
        {sellerFilter ? `Products from ${sellerFilter.name}` : "Browse Products"}
      </h1>

      <form onSubmit={handleSearch} className="mb-4 flex gap-2">
        <input
          type="text"
          className="border p-2 rounded w-full"
          placeholder="Search product or seller name..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button
          type="submit"
          className="bg-blue-500 text-white px-4 rounded hover:bg-blue-600"
        >
          Search
        </button>
        {sellerFilter && (
          <button
            type="button"
            onClick={resetSellerFilter}
            className="ml-2 text-sm text-gray-600 underline"
          >
            Back to global results
          </button>
        )}
      </form>

      {loading ? (
        <p>Loading...</p>
      ) : products.length === 0 ? (
        <p>No products found.</p>
      ) : (
        <table className="w-full table-auto border border-gray-200">
          <thead>
            <tr className="bg-gray-100">
              <th className="border px-4 py-2 text-left">Seller</th>
              <th className="border px-4 py-2 text-left">Product</th>
              <th className="border px-4 py-2 text-right">Price</th>
              <th className="border px-4 py-2 text-right">Quantity</th>
              <th className="border px-4 py-2 text-right">Add to cart</th>
            </tr>
          </thead>
          <tbody>
            {(products ?? []).map((p) => (
              <tr key={`${p.seller_id}-${p.product_id}`} className="hover:bg-gray-50">
                <td className="border px-4 py-2 text-blue-600 hover:underline cursor-pointer" onClick={() => filterBySeller({ id: p.seller_id, name: p.seller_name })}>
                  {p.seller_name}
                </td>
                <td className="border px-4 py-2">{p.product_name}</td>
                <td className="border px-4 py-2 text-right">{p.price}</td>
                <td className="border px-4 py-2 text-right">{p.quantity}</td>
                <td className="border px-4 py-2 text-right">
                  <input
                    type="number"
                    min="1"
                    defaultValue="1"
                    className="w-16 mr-2 border rounded px-2 py-1"
                    onChange={(e) => handleQuantityChange(p.product_id, e.target.value)}
                  />
                  <button
                    className="bg-green-500 text-white px-2 py-1 rounded hover:bg-green-600"
                    onClick={() => handleAddToCart(p)}
                  >
                    Add to Cart
                  </button>
                </td>

              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default BrowseProducts;
