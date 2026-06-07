import { useState, useEffect } from "react";
import { useAppContext } from "../../context/AppContext";
import assets from "../../assets/assets";
import toast from "react-hot-toast";
import { getVendorOrders, updateOrderStatus } from "../../api/orderApi";

const VendorOrders = () => {
  const { currency } = useAppContext();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState("All");
  const [selectedOrder, setSelectedOrder] = useState(null);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      setLoading(true);
      const vendorId = localStorage.getItem("vendorId");
      if (vendorId) {
        const res = await getVendorOrders(vendorId);
        if (res.data.success) {
          setOrders(res.data.orders);
        }
      }
    } catch (error) {
      console.error("Error fetching orders:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateStatus = async (orderId, newStatus) => {
    try {
      const res = await updateOrderStatus(orderId, { status: newStatus });
      if (res.data.success) {
        setOrders(orders.map(order => 
          order._id === orderId ? { ...order, status: newStatus } : order
        ));
        toast.success(`Order status updated to ${newStatus}`);
      }
    } catch (error) {
      console.error("Error updating order:", error);
      toast.error("Failed to update order status");
    }
  };

  const getStatusBadge = (status) => {
    const statusColors = {
      'Pending': 'bg-yellow-100 text-yellow-800',
      'Processing': 'bg-blue-100 text-blue-800',
      'Shipped': 'bg-indigo-100 text-indigo-800',
      'Delivered': 'bg-green-100 text-green-800',
      'Cancelled': 'bg-red-100 text-red-800',
    };
    return statusColors[status] || 'bg-gray-100 text-gray-800';
  };

  const filteredOrders = statusFilter === "All" 
    ? orders 
    : orders.filter(order => order.status === statusFilter);

  const statusCounts = {
    All: orders.length,
    Pending: orders.filter(o => o.status === "Pending").length,
    Processing: orders.filter(o => o.status === "Processing").length,
    Shipped: orders.filter(o => o.status === "Shipped").length,
    Delivered: orders.filter(o => o.status === "Delivered").length,
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#4fbf8b]"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Orders</h1>
          <p className="text-gray-500">Manage incoming orders from customers</p>
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <img src={assets.delivery_truck_icon} alt="" className="w-5 h-5" />
          <span>Total Orders: {orders.length}</span>
        </div>
      </div>

      {/* Status Filter Tabs */}
      <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
        <div className="flex flex-wrap gap-2">
          {Object.keys(statusCounts).map(status => (
            <button
              key={status}
              onClick={() => setStatusFilter(status)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
                statusFilter === status
                  ? "bg-[#4fbf8b] text-white"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              {status} ({statusCounts[status]})
            </button>
          ))}
        </div>
      </div>

      {/* Orders List */}
      <div className="space-y-4">
        {filteredOrders.length === 0 ? (
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-12 text-center">
            <img src={assets.box_icon} alt="" className="w-16 h-16 mx-auto mb-4 opacity-50" />
            <h3 className="text-lg font-medium text-gray-800 mb-2">No orders found</h3>
            <p className="text-gray-500">
              {statusFilter === "All" 
                ? "You haven't received any orders yet"
                : `No ${statusFilter.toLowerCase()} orders`}
            </p>
          </div>
        ) : (
          filteredOrders.map((order) => (
            <div key={order._id} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
              {/* Order Header */}
              <div className="p-4 border-b border-gray-100 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-[#4fbf8b]/10 rounded-lg flex items-center justify-center">
                    <img src={assets.box_icon} alt="" className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-800">Order #{order._id.slice(-6)}</p>
                    <p className="text-sm text-gray-500">{new Date(order.createdAt).toLocaleDateString()}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusBadge(order.status)}`}>
                    {order.status}
                  </span>
                  <span className="text-xl font-bold text-[#4fbf8b]">{currency}{order.amount}</span>
                </div>
              </div>

              {/* Order Details */}
              <div className="p-4">
                <div className="flex flex-col lg:flex-row gap-6">
                  {/* Items */}
                  <div className="flex-1">
                    <h4 className="text-sm font-medium text-gray-500 mb-3">Order Items</h4>
                    <div className="space-y-2">
                      {order.items.map((item, idx) => (
                        <div key={idx} className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                            <span className="text-xs font-medium text-gray-600">x{item.quantity}</span>
                          </div>
                          <div>
                            <p className="font-medium text-gray-800">{item.name}</p>
                            <p className="text-sm text-gray-500">{currency}{item.price} each</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Customer Info */}
                  <div className="lg:w-64">
                    <h4 className="text-sm font-medium text-gray-500 mb-3">Customer Details</h4>
                    <div className="bg-gray-50 rounded-lg p-3">
                      <p className="font-medium text-gray-800">{order.customer?.name || "N/A"}</p>
                      <p className="text-sm text-gray-600">{order.customer?.address || "N/A"}</p>
                      <p className="text-sm text-gray-600">{order.customer?.phone || "N/A"}</p>
                    </div>
                  </div>

                  {/* Payment Info */}
                  <div className="lg:w-48">
                    <h4 className="text-sm font-medium text-gray-500 mb-3">Payment</h4>
                    <div className="space-y-2">
                      <p className="text-sm">
                        <span className="text-gray-500">Method:</span>{" "}
                        <span className="font-medium">{order.paymentType}</span>
                      </p>
                      <p className="text-sm">
                        <span className="text-gray-500">Status:</span>{" "}
                        <span className={`font-medium ${order.isPaid ? 'text-green-600' : 'text-yellow-600'}`}>
                          {order.isPaid ? "Paid" : "Pending"}
                        </span>
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="p-4 border-t border-gray-100 bg-gray-50">
                <div className="flex flex-wrap gap-2">
                  {order.status === "Pending" && (
                    <button
                      onClick={() => handleUpdateStatus(order._id, "Processing")}
                      className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition text-sm font-medium"
                    >
                      Accept Order
                    </button>
                  )}
                  {order.status === "Processing" && (
                    <button
                      onClick={() => handleUpdateStatus(order._id, "Shipped")}
                      className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition text-sm font-medium"
                    >
                      Mark as Shipped
                    </button>
                  )}
                  {order.status === "Shipped" && (
                    <button
                      onClick={() => handleUpdateStatus(order._id, "Delivered")}
                      className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition text-sm font-medium"
                    >
                      Confirm Delivery
                    </button>
                  )}
                  <button
                    onClick={() => setSelectedOrder(order)}
                    className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-100 transition text-sm font-medium"
                  >
                    View Details
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default VendorOrders;
