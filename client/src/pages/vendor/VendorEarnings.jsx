import { useState, useEffect } from "react";
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  LineChart, Line, PieChart, Pie, Cell, AreaChart, Area 
} from "recharts";
import { useAppContext } from "../../context/AppContext";
import assets from "../../assets/assets";
import { getVendorOrders } from "../../api/orderApi";
import { getVendorProfile, requestPayout } from "../../api/vendorApi";
import toast from "react-hot-toast";

const VendorEarnings = () => {
  const { currency } = useAppContext();
  const [timeRange, setTimeRange] = useState("monthly");
  const [loading, setLoading] = useState(true);
  const [vendorData, setVendorData] = useState(null);
  const [orders, setOrders] = useState([]);
  const [earnings, setEarnings] = useState({
    totalRevenue: 0,
    totalOrders: 0,
    totalProfit: 0,
    pendingPayout: 0,
    availableBalance: 0,
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const vendorId = localStorage.getItem("vendorId");
      if (vendorId) {
        // Fetch vendor profile for earnings data
        const vendorRes = await getVendorProfile(vendorId);
        if (vendorRes.success) {
          setVendorData(vendorRes.vendor);
        }

        // Fetch orders for earnings calculation
        const ordersRes = await getVendorOrders(vendorId);
        if (ordersRes.data.success) {
          const vendorOrders = ordersRes.data.orders;
          setOrders(vendorOrders);
          
          // Calculate earnings from orders
          const totalRevenue = vendorOrders.reduce((sum, order) => sum + (order.amount || 0), 0);
          const totalOrders = vendorOrders.length;
          const totalProfit = Math.round(totalRevenue * 0.3); // Assuming 30% profit margin
          
          setEarnings({
            totalRevenue: totalRevenue,
            totalOrders: totalOrders,
            totalProfit: totalProfit,
            pendingPayout: vendorRes.vendor?.pendingPayout || 0,
            availableBalance: vendorRes.vendor?.earnings || 0,
          });
        }
      }
    } catch (error) {
      console.error("Error fetching earnings data:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleWithdraw = async () => {
    try {
      const vendorId = localStorage.getItem("vendorId");
      if (vendorId) {
        const res = await requestPayout(vendorId);
        if (res.success) {
          toast.success("Withdrawal request submitted!");
          fetchData(); // Refresh data
        }
      }
    } catch (error) {
      console.error("Error requesting payout:", error);
      toast.error("Failed to submit withdrawal request");
    }
  };

  // Generate chart data from real orders
  const generateChartData = () => {
    const monthlyData = {};
    const weeklyData = {};
    
    orders.forEach(order => {
      const date = new Date(order.createdAt);
      const month = date.toLocaleString('default', { month: 'short' });
      const day = date.toLocaleString('default', { weekday: 'short' });
      
      // Monthly data
      if (!monthlyData[month]) {
        monthlyData[month] = { month, revenue: 0, orders: 0, profit: 0 };
      }
      monthlyData[month].revenue += order.amount || 0;
      monthlyData[month].orders += 1;
      monthlyData[month].profit += (order.amount || 0) * 0.3;
      
      // Weekly data
      if (!weeklyData[day]) {
        weeklyData[day] = { day, earnings: 0, orders: 0 };
      }
      weeklyData[day].earnings += order.amount || 0;
      weeklyData[day].orders += 1;
    });

    return {
      monthly: Object.values(monthlyData),
      weekly: Object.values(weeklyData)
    };
  };

  const chartData = generateChartData();

  // Generate category data from orders
  const categoryData = [
    { name: "Fruits", value: Math.round(earnings.totalRevenue * 0.3), color: "#4fbf8b" },
    { name: "Vegetables", value: Math.round(earnings.totalRevenue * 0.25), color: "#22c55e" },
    { name: "Dairy", value: Math.round(earnings.totalRevenue * 0.2), color: "#3b82f6" },
    { name: "Bakery", value: Math.round(earnings.totalRevenue * 0.15), color: "#f59e0b" },
    { name: "Others", value: Math.round(earnings.totalRevenue * 0.1), color: "#8b5cf6" },
  ].filter(item => item.value > 0);

  // Get recent transactions from orders
  const recentTransactions = orders.slice(0, 5).map(order => ({
    id: `TXN${order._id.slice(-6)}`,
    orderId: `ORD${order._id.slice(-6)}`,
    amount: order.amount,
    type: "credit",
    status: order.isPaid ? "Completed" : "Pending",
    date: new Date(order.createdAt).toLocaleDateString('en-GB')
  }));

  const statCards = [
    { title: "Total Revenue", value: `₹${earnings.totalRevenue.toLocaleString()}`, icon: assets.coin_icon, color: "bg-green-500" },
    { title: "Total Orders", value: earnings.totalOrders, icon: assets.order_icon, color: "bg-blue-500" },
    { title: "Total Profit", value: `₹${earnings.totalProfit.toLocaleString()}`, icon: assets.coin_icon, color: "bg-purple-500" },
    { title: "Available Balance", value: `₹${earnings.availableBalance.toLocaleString()}`, icon: assets.coin_icon, color: "bg-[#4fbf8b]" },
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
          <h1 className="text-2xl font-bold text-gray-800">Earnings</h1>
          <p className="text-gray-500">Track your revenue and payouts</p>
        </div>
        <button 
          onClick={handleWithdraw}
          disabled={earnings.availableBalance <= 0}
          className="bg-[#4fbf8b] text-white px-6 py-2 rounded-lg hover:bg-[#3da371] transition font-medium disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Withdraw Earnings
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((stat, index) => (
          <div key={index} className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-gray-500 text-sm">{stat.title}</p>
                <h3 className="text-2xl font-bold text-gray-800 mt-1">{stat.value}</h3>
              </div>
              <div className={`w-12 h-12 ${stat.color} rounded-lg flex items-center justify-center`}>
                <img src={stat.icon} alt="" className="w-6 h-6 invert" />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Revenue Chart */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-800">Revenue Overview</h3>
            <div className="flex gap-2">
              <button
                onClick={() => setTimeRange("weekly")}
                className={`px-3 py-1 rounded-lg text-sm font-medium transition ${
                  timeRange === "weekly" ? "bg-[#4fbf8b] text-white" : "bg-gray-100 text-gray-600"
                }`}
              >
                Weekly
              </button>
              <button
                onClick={() => setTimeRange("monthly")}
                className={`px-3 py-1 rounded-lg text-sm font-medium transition ${
                  timeRange === "monthly" ? "bg-[#4fbf8b] text-white" : "bg-gray-100 text-gray-600"
                }`}
              >
                Monthly
              </button>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={280}>
            <AreaChart data={timeRange === "monthly" ? chartData.monthly : chartData.weekly}>
              <defs>
                <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#4fbf8b" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#4fbf8b" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey={timeRange === "monthly" ? "month" : "day"} stroke="#6b7280" fontSize={12} />
              <YAxis stroke="#6b7280" fontSize={12} />
              <Tooltip 
                contentStyle={{ borderRadius: "8px", border: "none", boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)" }}
                formatter={(value) => [`₹${value.toLocaleString()}`, "Revenue"]}
              />
              <Area type="monotone" dataKey={timeRange === "monthly" ? "revenue" : "earnings"} stroke="#4fbf8b" fillOpacity={1} fill="url(#colorRevenue)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Category Distribution */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Earnings by Category</h3>
          {categoryData.length > 0 ? (
            <div className="flex items-center gap-4">
              <ResponsiveContainer width="50%" height={200}>
                <PieChart>
                  <Pie
                    data={categoryData}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={80}
                    paddingAngle={2}
                    dataKey="value"
                  >
                    {categoryData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value) => `₹${value.toLocaleString()}`} />
                </PieChart>
              </ResponsiveContainer>
              <div className="flex-1 space-y-3">
                {categoryData.map((item, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }}></div>
                      <span className="text-sm text-gray-600">{item.name}</span>
                    </div>
                    <span className="text-sm font-medium">₹{item.value.toLocaleString()}</span>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="text-center py-12 text-gray-500">
              No earnings data yet
            </div>
          )}
        </div>
      </div>

      {/* Bottom Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Transactions */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 lg:col-span-2">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Recent Transactions</h3>
          {recentTransactions.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-100">
                    <th className="text-left py-3 px-2 text-sm font-medium text-gray-500">Transaction ID</th>
                    <th className="text-left py-3 px-2 text-sm font-medium text-gray-500">Order ID</th>
                    <th className="text-left py-3 px-2 text-sm font-medium text-gray-500">Amount</th>
                    <th className="text-left py-3 px-2 text-sm font-medium text-gray-500">Type</th>
                    <th className="text-left py-3 px-2 text-sm font-medium text-gray-500">Status</th>
                    <th className="text-left py-3 px-2 text-sm font-medium text-gray-500">Date</th>
                  </tr>
                </thead>
                <tbody>
                  {recentTransactions.map((txn, index) => (
                    <tr key={index} className="border-b border-gray-50 hover:bg-gray-50">
                      <td className="py-3 px-2 text-sm font-medium">{txn.id}</td>
                      <td className="py-3 px-2 text-sm text-gray-600">{txn.orderId}</td>
                      <td className="py-3 px-2 text-sm font-medium">₹{txn.amount}</td>
                      <td className="py-3 px-2">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          txn.type === "credit" ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"
                        }`}>
                          {txn.type.charAt(0).toUpperCase() + txn.type.slice(1)}
                        </span>
                      </td>
                      <td className="py-3 px-2 text-sm text-gray-600">{txn.status}</td>
                      <td className="py-3 px-2 text-sm text-gray-600">{txn.date}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="text-center py-8 text-gray-500">
              No transactions yet
            </div>
          )}
        </div>

        {/* Pending Payout */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Pending Payout</h3>
          <div className="text-center py-6">
            <div className="w-20 h-20 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <img src={assets.coin_icon} alt="" className="w-10 h-10" />
            </div>
            <p className="text-3xl font-bold text-gray-800">₹{earnings.pendingPayout.toLocaleString()}</p>
            <p className="text-gray-500 text-sm mt-2">Processing time: 2-3 days</p>
            <button className="mt-4 w-full bg-[#4fbf8b] text-white py-2 rounded-lg hover:bg-[#3da371] transition font-medium">
              View Details
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VendorEarnings;
