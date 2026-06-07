import { useFarmerContext } from "../context/FarmerContext";
import { useNavigate } from "react-router-dom";

const MyRental = () => {
  const { rentals } = useFarmerContext();
  const navigate = useNavigate();

  const getIcon = (item) => {
    switch (item) {
      case "Tractor":
        return "🚜";
      case "Harvester":
        return "🌾";
      case "Seeder":
        return "🌱";
      case "Irrigation Machine":
        return "💧";
      case "Seeds":
        return "🌿";
      case "Fertilizers":
        return "🧪";
      case "Pesticides":
        return "🔬";
      default:
        return "📦";
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-green-100 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">

        {/* HEADER */}
        <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-8">
          🚜 My Rentals
        </h1>

        {/* ================= TABLE CARD ================= */}
        <div className="bg-white/80 backdrop-blur-lg border border-white/40 rounded-2xl shadow-lg overflow-hidden">

          {rentals.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full text-sm md:text-base">
                <thead className="bg-green-50 text-gray-700">
                  <tr>
                    <th className="px-6 py-4 text-left">Item</th>
                    <th className="px-6 py-4 text-left">Duration</th>
                    <th className="px-6 py-4 text-left">Condition</th>
                    <th className="px-6 py-4 text-left">Due Date</th>
                    <th className="px-6 py-4 text-left">Status</th>
                    <th className="px-6 py-4 text-left">Action</th>
                  </tr>
                </thead>

                <tbody>
                  {rentals.map((rental) => (
                    <tr
                      key={rental.id}
                      className="border-t hover:bg-green-50/40 transition"
                    >
                      <td className="px-6 py-4 flex items-center gap-3 font-medium">
                        <span className="text-2xl">
                          {getIcon(rental.item)}
                        </span>
                        {rental.item}
                      </td>

                      <td className="px-6 py-4 text-gray-600">
                        {rental.duration}
                      </td>

                      <td className="px-6 py-4 text-gray-600">
                        {rental.condition}
                      </td>

                      <td className="px-6 py-4 text-gray-600">
                        {rental.dueDate}
                      </td>

                      <td className="px-6 py-4">
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-semibold ${
                            rental.status === "Active"
                              ? "bg-green-100 text-green-700"
                              : "bg-gray-100 text-gray-600"
                          }`}
                        >
                          {rental.status}
                        </span>
                      </td>

                      <td className="px-6 py-4">
                        <button
                          className="bg-green-500 hover:bg-green-600
                          text-white px-4 py-1.5 rounded-lg
                          text-sm transition"
                        >
                          View Details
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            /* EMPTY STATE */
            <div className="text-center py-16">
              <div className="text-6xl mb-4">🚜</div>
              <p className="text-gray-500 text-lg mb-6">
                No equipment rented yet
              </p>

              <button
                onClick={() => navigate("/farmer/rent")}
                className="bg-gradient-to-r from-green-500 to-green-700
                text-white px-8 py-3 rounded-xl font-semibold
                hover:scale-105 transition"
              >
                Rent Equipment
              </button>
            </div>
          )}
        </div>

        {/* ================= SUMMARY ================= */}
        <div className="mt-10 grid gap-6 md:grid-cols-3">

          {/* ACTIVE */}
          <div className="bg-gradient-to-br from-green-500 to-green-700 text-white rounded-2xl p-6 shadow-lg">
            <p className="opacity-90">Active Rentals</p>
            <h2 className="text-3xl font-bold mt-2">
              {rentals.length}
            </h2>
          </div>

          {/* TYPES */}
          <div className="bg-gradient-to-br from-blue-500 to-blue-700 text-white rounded-2xl p-6 shadow-lg">
            <p className="opacity-90">Equipment Types</p>
            <h2 className="text-3xl font-bold mt-2">
              {rentals.length > 0 ? new Set(rentals.map((r) => r.item)).size : 0}
            </h2>
          </div>

          {/* RETURNS */}
          <div className="bg-gradient-to-br from-orange-500 to-orange-700 text-white rounded-2xl p-6 shadow-lg">
            <p className="opacity-90">Upcoming Returns</p>
            <h2 className="text-3xl font-bold mt-2">
              {rentals.filter((r) => r.status === "Active").length}
            </h2>
          </div>
        </div>

        {/* BACK BUTTON */}
        <div className="mt-10 text-center">
          <button
            onClick={() => navigate("/farmer")}
            className="text-green-600 font-semibold hover:underline"
          >
            ← Back to Dashboard
          </button>
        </div>
      </div>
    </div>
  );
};

export default MyRental;