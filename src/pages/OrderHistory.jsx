import { useEffect, useState } from "react";
import authAxios from "../utils/authAxios";

export default function OrderHistory({ user }) {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);


  const fetchOrders = async () => {
    setLoading(true);
    try {
      const params = {};

      if (user.role === "seller") {
        params.seller_id = user.id;
      } else if (user.role === "buyer") {
        params.buyer_id = user.id;
      }

      const res = await authAxios.get(`/api/orders`, { params });
      setOrders(res.data);
    } catch (err) {
      console.error("Failed to fetch orders", err);
    } finally {
      setLoading(false);
    }
  };


  useEffect(() => {
    if (!user) return;

    fetchOrders();
  }, [user]);

  const updateStatus = async (orderId, newStatus) => {
    try {
      await authAxios.patch(`/api/orders/${orderId}`, {
        status: newStatus,
      });
      fetchOrders();
    } catch (err) {
      console.error(`Failed to update status for order ${orderId}`, err);
    }
  };


  if (loading) return <div className="p-4">Loading order history...</div>;

  return (
    <div className="p-4 max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Order History</h1>
      {orders.length === 0 ? (
        <p>No orders found.</p>
      ) : (
        orders.map((order) => {
          const totalPrice = order.order_products.reduce(
            (total, op) => total + op.price * op.quantity,
            0
          );

          return (
            <div
              key={order.id}
              className="border rounded-lg mb-6 shadow-sm overflow-hidden"
            >
              <div className="bg-gray-100 p-4 flex flex-col md:flex-row justify-between gap-2">
                <div>
                  <div className="font-semibold">
                    Order #{order.id} -{" "}
                    <span
                      className={`capitalize font-semibold px-2 py-1 rounded text-white text-sm ${order.status === "pending"
                          ? "bg-yellow-500"
                          : order.status === "confirmed"
                            ? "bg-blue-500"
                            : order.status === "completed"
                              ? "bg-green-600"
                              : order.status === "rejected"
                                ? "bg-red-600"
                                : "bg-gray-400"
                        }`}
                    >
                      {order.status}
                    </span>
                  </div>
                  <div className="text-sm text-gray-600">
                    {user.role === "buyer"
                      ? `From Seller: ${order.seller.name}`
                      : `To Buyer: ${order.buyer.name}`}
                  </div>
                </div>
                <div className="text-sm text-right">
                  <div className="text-gray-500">
                    Total Items: {order.order_products.length}
                  </div>
                  <div className="text-lg font-bold text-gray-800">
                    Total: Rp {totalPrice.toLocaleString()}
                  </div>
                </div>
              </div>

              <div className="divide-y">
                {order.order_products.map((op) => {
                  const p = op.seller_product.product;
                  return (
                    <div key={op.id} className="flex gap-4 p-4 items-center">
                      <img
                        src={p.image_url}
                        alt={p.name}
                        className="w-20 h-20 object-cover rounded"
                      />
                      <div className="flex-1">
                        <div className="font-medium">{p.name}</div>
                        <div className="text-sm text-gray-600">
                          {p.description}
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-sm">Qty: {op.quantity}</div>
                        <div className="text-sm font-semibold">
                          Rp {op.price.toLocaleString()}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {user.role === "seller" && (
                <div className="p-4 border-t flex gap-2">
                  {order.status === "pending" && (
                    <>
                      <button
                        onClick={() => updateStatus(order.id, "confirmed")}
                        className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
                      >
                        Confirm
                      </button>
                      <button
                        onClick={() => updateStatus(order.id, "rejected")}
                        className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
                      >
                        Reject
                      </button>
                    </>
                  )}
                  {order.status === "confirmed" && (
                    <button
                      onClick={() => updateStatus(order.id, "completed")}
                      className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
                    >
                      Mark as Complete
                    </button>
                  )}
                </div>
              )}
            </div>
          );
        })
      )}
    </div>
  );
}
