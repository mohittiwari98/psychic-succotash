import { useState } from "react";
import { useAppContext } from "../../context/AppContext";
import assets from "../../assets/assets";
import toast from "react-hot-toast";

const VendorProfile = () => {
  const { user } = useAppContext();
  const [isEditing, setIsEditing] = useState(false);
  const [profile, setProfile] = useState({
    shopName: "GreenCart Fresh Foods",
    ownerName: "John Vendor",
    email: "vendor@greencart.com",
    phone: "+91 9876543210",
    address: "123 Market Road, Mumbai, Maharashtra",
    city: "Mumbai",
    state: "Maharashtra",
    zipCode: "400001",
    country: "India",
    bankName: "State Bank of India",
    accountNumber: "**** **** **** 1234",
    ifscCode: "SBIN0001234",
    upiId: "vendor@upi",
    gstNumber: "27AAPFU1234K1Z5",
    shopLicense: "MH/2024/123456",
    joinedDate: "2024-01-15",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProfile({ ...profile, [name]: value });
  };

  const handleSave = () => {
    setIsEditing(false);
    toast.success("Profile updated successfully");
  };

  const inputFields = [
    { label: "Shop Name", name: "shopName", type: "text" },
    { label: "Owner Name", name: "ownerName", type: "text" },
    { label: "Email", name: "email", type: "email" },
    { label: "Phone", name: "phone", type: "tel" },
    { label: "Address", name: "address", type: "text" },
    { label: "City", name: "city", type: "text" },
    { label: "State", name: "state", type: "text" },
    { label: "Zip Code", name: "zipCode", type: "text" },
    { label: "Country", name: "country", type: "text" },
  ];

  const bankFields = [
    { label: "Bank Name", name: "bankName", type: "text" },
    { label: "Account Number", name: "accountNumber", type: "text" },
    { label: "IFSC Code", name: "ifscCode", type: "text" },
    { label: "UPI ID", name: "upiId", type: "text" },
  ];

  const documentFields = [
    { label: "GST Number", name: "gstNumber", type: "text" },
    { label: "Shop License", name: "shopLicense", type: "text" },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">My Profile</h1>
          <p className="text-gray-500">Manage your vendor profile and settings</p>
        </div>
        <button
          onClick={() => setIsEditing(!isEditing)}
          className={`px-6 py-2 rounded-lg font-medium transition ${
            isEditing
              ? "bg-green-500 text-white hover:bg-green-600"
              : "bg-[#4fbf8b] text-white hover:bg-[#3da371]"
          }`}
        >
          {isEditing ? "Cancel" : "Edit Profile"}
        </button>
      </div>

      {/* Profile Card */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        {/* Banner */}
        <div className="h-32 bg-gradient-to-r from-[#4fbf8b] to-[#3da371]"></div>
        
        {/* Profile Info */}
        <div className="px-6 pb-6">
          <div className="flex flex-col md:flex-row items-start md:items-end gap-4 -mt-12 mb-6">
            <div className="w-24 h-24 bg-white rounded-xl shadow-md border-4 border-white flex items-center justify-center">
              <img src={assets.profile_icon} alt="" className="w-16 h-16" />
            </div>
            <div className="flex-1">
              <h2 className="text-xl font-bold text-gray-800">{profile.shopName}</h2>
              <p className="text-gray-500">{profile.ownerName}</p>
              <p className="text-sm text-gray-400">Member since {profile.joinedDate}</p>
            </div>
            <div className="flex gap-3">
              <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium">
                Verified Vendor
              </span>
              <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">
                Active
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Shop Information */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
          <img src={assets.profile_icon} alt="" className="w-5 h-5" />
          Shop Information
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {inputFields.map((field) => (
            <div key={field.name}>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                {field.label}
              </label>
              <input
                type={field.type}
                name={field.name}
                value={profile[field.name]}
                onChange={handleChange}
                disabled={!isEditing}
                className={`w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#4fbf8b]/50 ${
                  isEditing ? "bg-white" : "bg-gray-50"
                }`}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Banking Details */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
          <img src={assets.bank_icon || assets.coin_icon} alt="" className="w-5 h-5" />
          Banking & Payment Details
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {bankFields.map((field) => (
            <div key={field.name}>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                {field.label}
              </label>
              <input
                type={field.type}
                name={field.name}
                value={profile[field.name]}
                onChange={handleChange}
                disabled={!isEditing}
                className={`w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#4fbf8b]/50 ${
                  isEditing ? "bg-white" : "bg-gray-50"
                }`}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Business Documents */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
          <img src={assets.product_list_icon} alt="" className="w-5 h-5" />
          Business Documents
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {documentFields.map((field) => (
            <div key={field.name}>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                {field.label}
              </label>
              <input
                type={field.type}
                name={field.name}
                value={profile[field.name]}
                onChange={handleChange}
                disabled={!isEditing}
                className={`w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#4fbf8b]/50 ${
                  isEditing ? "bg-white" : "bg-gray-50"
                }`}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Save Button */}
      {isEditing && (
        <div className="flex justify-end gap-4">
          <button
            onClick={() => setIsEditing(false)}
            className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition font-medium"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="px-6 py-2 bg-[#4fbf8b] text-white rounded-lg hover:bg-[#3da371] transition font-medium"
          >
            Save Changes
          </button>
        </div>
      )}

      {/* Account Actions */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Account Actions</h3>
        <div className="flex flex-wrap gap-4">
          <button className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition flex items-center gap-2">
            <img src={assets.menu_icon} alt="" className="w-5 h-5" />
            Account Settings
          </button>
          <button className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition flex items-center gap-2">
            <img src={assets.order_icon} alt="" className="w-5 h-5" />
            Notifications
          </button>
          <button className="px-4 py-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition flex items-center gap-2">
            <img src={assets.remove_icon} alt="" className="w-5 h-5" />
            Deactivate Account
          </button>
        </div>
      </div>
    </div>
  );
};

export default VendorProfile;
