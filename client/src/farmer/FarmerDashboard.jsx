import React from "react";
import { Tractor, Package, IndianRupee, Clock } from "lucide-react";
import { useFarmerContext } from "../context/FarmerContext";

const FarmerDashboard = () => {
  const { rentals, supplies, agreements, earnings } = useFarmerContext();

  // Calculate stats from real data
  const activeRentals = rentals.filter(r => r.status === "Active").length;
  const totalSupplies = supplies.length;
  
  // Format date for display
  const formatDate = (date) => {
    if (!date) return "N/A";
    return new Date(date).toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric"
    });
  };

  // Get recent activities from real data
  const recentActivities = [
    ...rentals.slice(0, 1).map(r => `Rented ${r.item} - ${r.duration}`),
    ...supplies.slice(0, 1).map(s => `Supplied ${s.quantity} ${s.unit || ""} of ${s.type}`),
    ...agreements.slice(0, 1).map(a => `Agreement with ${a.company} - ${a.status}`)
  ].filter(Boolean);

  // Fallback activities if no data
  const activities = recentActivities.length > 0 
    ? recentActivities 
    : ["No recent activity yet"];

  const stats = [
    {
      title: "Active Rentals",
      value: activeRentals,
      icon: <Tractor size={28} />,
      color: "bg-green-100 text-green-600",
    },
    {
      title: "Total Supplies",
      value: totalSupplies,
      icon: <Package size={28} />,
      color: "bg-indigo-100 text-indigo-600",
    },
    {
      title: "Total Earnings",
      value: `₹${earnings.total.toLocaleString()}`,
      icon: <IndianRupee size={28} />,
      color: "bg-yellow-100 text-yellow-600",
    },
    {
      title: "Pending Payment",
      value: `₹${earnings.pending.toLocaleString()}`,
      icon: <Clock size={28} />,
      color: "bg-red-100 text-red-600",
    },
  ];

  const rentalData = rentals.length > 0 ? rentals : [];

  return (
    <div className="space-y-8">

      {/* Heading */}
      <div>
        <h1 className="text-2xl font-semibold text-gray-800">
          Farmer Dashboard 🌾
        </h1>
        <p className="text-gray-500">
          Manage rentals, supplies and farming progress
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((item, index) => (
          <div
            key={index}
            className="bg-white rounded-xl shadow-sm p-5 flex items-center gap-4"
          >
            <div className={`p-3 rounded-lg ${item.color}`}>
              {item.icon}
            </div>

            <div>
              <p className="text-gray-500 text-sm">{item.title}</p>
              <h2 className="text-xl font-semibold">{item.value}</h2>
            </div>
          </div>
        ))}
      </div>

      {/* Active Rentals */}
      <div className="bg-white rounded-xl shadow-sm p-6">
        <h2 className="text-lg font-semibold mb-4">
          Active Rentals
        </h2>

        <div className="space-y-4">
          {rentalData.length > 0 ? (
            rentalData.map((rent, index) => (
              <div
                key={index}
                className="flex justify-between items-center border rounded-lg p-4"
              >
                <div>
                  <p className="font-medium">{rent.item}</p>
                  <p className="text-sm text-gray-500">
                    Duration: {rent.duration}
                  </p>
                </div>

                <div className="text-right">
                  <p className="text-sm text-gray-500">
                    Return: {formatDate(rent.dueDate)}
                  </p>
                  <span className={`text-xs px-3 py-1 rounded-full ${
                    rent.status === "Active" 
                      ? "bg-green-100 text-green-600" 
                      : "bg-gray-100 text-gray-600"
                  }`}>
                    {rent.status}
                  </span>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-4 text-gray-500">
              No rentals yet
            </div>
          )}
        </div>
      </div>

      {/* Supply Progress */}
      <div className="bg-white rounded-xl shadow-sm p-6">
        <h2 className="text-lg font-semibold mb-4">
          Product Supply Progress
        </h2>

        {supplies.length > 0 ? (
          <div>
            <p className="text-sm text-gray-600 mb-2">
              Total Supplies: {supplies.length}
            </p>
            <div className="space-y-2">
              {supplies.slice(0, 3).map((supply, index) => (
                <div key={index} className="flex justify-between items-center p-2 bg-gray-50 rounded">
                  <span>{supply.type}</span>
                  <span className={`text-xs px-2 py-1 rounded-full ${
                    supply.status === "Approved" ? "bg-green-100 text-green-600" :
                    supply.status === "Rejected" ? "bg-red-100 text-red-600" :
                    "bg-yellow-100 text-yellow-600"
                  }`}>
                    {supply.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <p className="text-gray-500">No supplies yet</p>
        )}
      </div>

      {/* Recent Activity */}
      <div className="bg-white rounded-xl shadow-sm p-6">
        <h2 className="text-lg font-semibold mb-4">
          Recent Activity
        </h2>

        <ul className="space-y-3">
          {activities.map((act, index) => (
            <li
              key={index}
              className="border-l-4 border-green-500 pl-4 text-gray-600"
            >
              {act}
            </li>
          ))}
        </ul>
      </div>

    </div>
  );
};

export default FarmerDashboard;