import { useState, useEffect } from "react";
import { useAppContext } from "../../context/AppContext";
import assets from "../../assets/assets";
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  LineChart, Line, PieChart, Pie, Cell
} from 'recharts';
import { getVendorOrders } from "../../api/orderApi";
import { getVendorProfile } from "../../api/vendorApi";
import { getVendorProducts } from "../../api/productApi";

const VendorDashboard = () => {
  const { currency } = useAppContext();
  const [loading, setLoading] = useState(true);
  const [vendorData, setVendorData] = useState(null);
  const [orders, setOrders] = useState([]);
  const [products, setProducts] = useState([]);
  
  // Stats state
  const [stats, setStats] = useState({
    totalSales: 0,
    totalOrders: 0,
    products: 0,
    pendingOrders: 0,
    productSales: 0, // Sales from products (offerPrice * stock)
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const vendorId = localStorage.getItem("vendorId");
      if (vendorId) {
        // Fetch vendor profile
        const vendorRes = await getVendorProfile(vendorId);
        if (vendorRes.data.success) {
          setVendorData(vendorRes.data.vendor);
        }

        // Fetch products
        const productsRes = await getVendorProducts(vendorId);
        const productsData = productsRes.data.success ? productsRes.data.products : [];
        setProducts(productsData);
        
        // Calculate product-based sales (offerPrice * stock for each product)
        const productSales = productsData.reduce((sum, product) => {
          const price = product.offerPrice || product.price || 0;
          return sum + (price * (product.stock || 0));
        }, 0);
        
        const productsCount = productsData.length;

        // Fetch orders
        const ordersRes = await getVendorOrders(vendorId);
        if (ordersRes.data.success) {
          const vendorOrders = ordersRes.data.orders;
          setOrders(vendorOrders);
          
          // Calculate stats
          const totalOrders = vendorOrders.length;
          const pendingOrders = vendorOrders.filter(o => o.status === "Pending" || o.status === "Processing").length;
          const orderSales = vendorOrders.reduce((sum, o) => sum + (o.amount || 0), 0);
          
          setStats({
            totalSales: orderSales + productSales, // Combined sales from orders + products
            totalOrders,
            products: productsCount,
            pendingOrders,
            productSales, // Product inventory value
          });
        } else {
          setStats(prev => ({
            ...prev,
            totalSales: productSales,
            products: productsCount,
            productSales,
          }));
        }
      }
    } catch (error) {
      console.error("Error fetching dashboard data:", error);
    } finally {
      setLoading(false);
    }
  };

  // Generate real chart data from orders
  const generateChartData = () => {
    const weeklyData = {};
    const monthlyData = {};
    
    orders.forEach(order => {
      const date = new Date(order.createdAt);
      const day = date.toLocaleString('default', { weekday: 'short' });
      const month = date.toLocaleString('default', { month: 'short' });
      
      // Weekly data
      if (!weeklyData[day]) {
        weeklyData[day] = { day, earnings: 0 };
      }
      weeklyData[day].earnings += order.amount || 0;
      
      // Monthly data
      if (!monthlyData[month]) {
        monthlyData[month] = { month, earnings: 0 };
      }
      monthlyData[month].earnings += order.amount || 0;
    });

    return {
      weekly: Object.values(weeklyData),
      monthly: Object.values(monthlyData)
    };
  };

  const chartData = generateChartData();

  // Category data from actual products
  const categoryCounts = products.reduce((acc, product) => {
    const cat = product.category || "Others";
    acc[cat] = (acc[cat] || 0) + 1;
    return acc;
  }, {});
  
  const categoryData = Object.entries(categoryCounts).map(([name, value]) => ({
    name,
    value
  }));

  const COLORS = ['#4fbf8b', '#f59e0b', '#3b82f6', '#8b5cf6', '#6b7280', '#ef4444'];

  // Get recent orders (last 4)
  const recentOrders = orders.slice(0, 4).map(order => ({
    id: `ORD${order._id.slice(-4)}`,
    customer: order.customer?.name || "Unknown",
    items: order.items?.length || 0,
    amount: order.amount || 0,
    status: order.status || "Pending"
  }));

  const statCards = [
    { 
      title: "Total Sales", 
      value: `₹${stats.totalSales.toLocaleString()}`, 
      change: "+12.5%", 
      positive: true,
      icon: assets.coin_icon,
      subtitle: `Orders: ₹${(stats.totalSales - stats.productSales).toLocaleString()} | Products: ₹${stats.productSales.toLocaleString()}`
    },
    { 
      title: "Total Orders", 
      value: stats.totalOrders.toString(), 
      change: "+8.2%", 
      positive: true,
      icon: assets.order_icon 
    },
    { 
      title: "Products Value", 
      value: `₹${stats.productSales.toLocaleString()}`, 
      change: "+2", 
      positive: true,
      icon: assets.product_list_icon,
      subtitle: `${stats.products} products in inventory`
    },
    { 
      title: "Pending Orders", 
      value: stats.pendingOrders.toString(), 
      change: "-3", 
      positive: true,
      icon: assets.delivery_truck_icon 
    },
  ];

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
          <h1 className="text-2xl font-bold text-gray-800">Vendor Dashboard</h1>
          <p className="text-gray-500">Welcome back! Here's your store overview</p>
        </div>
        <div className="flex gap-3">
          <button className="px-4 py-2 bg-[#4fbf8b] text-white rounded-lg hover:bg-[#3da371] transition flex items-center gap-2">
            <img src={assets.add_icon} alt="" className="w-4 h-4" />
            Add Product
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((stat, index) => (
          <div key={index} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-[#4fbf8b]/10 rounded-lg flex items-center justify-center">
                <img src={stat.icon} alt="" className="w-6 h-6" />
              </div>
              <span className={`text-sm font-medium ${stat.positive ? 'text-green-600' : 'text-red-600'}`}>
                {stat.change}
              </span>
            </div>
            <h3 className="text-gray-500 text-sm">{stat.title}</h3>
            <p className="text-2xl font-bold text-gray-800">{stat.value}</p>
            {stat.subtitle && (
              <p className="text-xs text-gray-400 mt-1">{stat.subtitle}</p>
            )}
          </div>
        ))}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Weekly Earnings Bar Chart */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Weekly Earnings (Orders)</h3>
          {chartData.weekly.length > 0 ? (
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={chartData.weekly}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="day" stroke="#9ca3af" />
                <YAxis stroke="#9ca3af" />
                <Tooltip 
                  contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}
                  formatter={(value) => [`₹${value}`, "Earnings"]}
                />
                <Bar dataKey="earnings" fill="#4fbf8b" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-64 flex items-center justify-center text-gray-500">
              No order earnings data yet
            </div>
          )}
        </div>

        {/* Monthly Earnings Line Chart */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Monthly Earnings (Orders)</h3>
          {chartData.monthly.length > 0 ? (
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={chartData.monthly}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="month" stroke="#9ca3af" />
                <YAxis stroke="#9ca3af" />
                <Tooltip 
                  contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}
                  formatter={(value) => [`₹${value}`, "Earnings"]}
                />
                <Line 
                  type="monotone" 
                  dataKey="earnings" 
                  stroke="#4fbf8b" 
                  strokeWidth={2}
                  dot={{ fill: '#4fbf8b', strokeWidth: 2 }}
                />
              </LineChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-64 flex items-center justify-center text-gray-500">
              No order earnings data yet
            </div>
          )}
        </div>
      </div>

      {/* Category & Recent Orders */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Category Distribution Pie Chart */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Products by Category</h3>
          {categoryData.length > 0 ? (
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-64 flex items-center justify-center text-gray-500">
              No products yet
            </div>
          )}
          <div className="flex flex-wrap justify-center gap-4 mt-4">
            {categoryData.map((item, index) => (
              <div key={index} className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[index] }}></div>
                <span className="text-sm text-gray-600">{item.name} ({item.value})</span>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Orders Table */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-800">Recent Orders</h3>
            <button className="text-[#4fbf8b] text-sm hover:underline">View All</button>
          </div>
          {recentOrders.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-100">
                    <th className="text-left py-3 text-sm font-medium text-gray-500">Order ID</th>
                    <th className="text-left py-3 text-sm font-medium text-gray-500">Customer</th>
                    <th className="text-left py-3 text-sm font-medium text-gray-500">Items</th>
                    <th className="text-left py-3 text-sm font-medium text-gray-500">Amount</th>
                    <th className="text-left py-3 text-sm font-medium text-gray-500">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {recentOrders.map((order) => (
                    <tr key={order.id} className="border-b border-gray-50">
                      <td className="py-3 text-sm font-medium text-gray-800">{order.id}</td>
                      <td className="py-3 text-sm text-gray-600">{order.customer}</td>
                      <td className="py-3 text-sm text-gray-600">{order.items}</td>
                      <td className="py-3 text-sm font-medium text-gray-800">{currency}{order.amount}</td>
                      <td className="py-3">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          order.status === 'Delivered' ? 'bg-green-100 text-green-800' :
                          order.status === 'Shipped' ? 'bg-blue-100 text-blue-800' :
                          order.status === 'Processing' ? 'bg-purple-100 text-purple-800' :
                          'bg-yellow-100 text-yellow-800'
                        }`}>
                          {order.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="text-center py-8 text-gray-500">
              No orders yet
            </div>
          )}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Quick Actions</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <button className="p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition text-center">
            <img src={assets.add_icon} alt="" className="w-8 h-8 mx-auto mb-2 text-[#4fbf8b]" />
            <span className="text-sm font-medium text-gray-700">Add Product</span>
          </button>
          <button className="p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition text-center">
            <img src={assets.order_icon} alt="" className="w-8 h-8 mx-auto mb-2 text-[#4fbf8b]" />
            <span className="text-sm font-medium text-gray-700">View Orders</span>
          </button>
          <button className="p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition text-center">
            <img src={assets.product_list_icon} alt="" className="w-8 h-8 mx-auto mb-2 text-[#4fbf8b]" />
            <span className="text-sm font-medium text-gray-700">Manage Stock</span>
          </button>
          <button className="p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition text-center">
            <img src={assets.coin_icon} alt="" className="w-8 h-8 mx-auto mb-2 text-[#4fbf8b]" />
            <span className="text-sm font-medium text-gray-700">Withdraw</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default VendorDashboard;
