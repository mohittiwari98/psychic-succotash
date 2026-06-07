import React from 'react';
import { Route, Routes, useLocation, useParams } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Login from './components/Login';
import AuthPage from './pages/AuthPage';

import Home from './pages/Home';



const AuthRouteWrapper = () => {
  const { role, mode } = useParams();

  // /auth/:role/:mode?
  return (
    <AuthPage
      initialRole={role || "seller"}
      initialMode={mode === "register" ? "register" : "login"}
    />
  );
};


import { useAppContext } from './context/AppContext';
import { useFarmerContext } from './context/FarmerContext';
import AllProducts from './pages/AllProducts';
import ProductCategory from './pages/ProductCategory';
import ProductDetails from './pages/ProductDetails';
import Cart from './pages/Cart';
import AddAddress from './pages/AddAddress';
import MyOrders from './pages/MyOrders';
import SellerLogin from './components/seller/SellerLogin';
import SellerRegister from './components/seller/SellerRegister';
import SellerLayout from './pages/seller/SellerLayout';
import AddProduct from './pages/seller/AddProduct';
import ProductLList from './pages/seller/ProductLList';
import Orders from './pages/seller/Orders';
import VendorLogin from './components/vendor/VendorLogin';
import VendorRegister from './components/vendor/VendorRegister';
import VendorLayout from './pages/vendor/VendorLayout';
import VendorDashboard from './pages/vendor/VendorDashboard';
import VendorProducts from './pages/vendor/VendorProducts';
import VendorOrders from './pages/vendor/VendorOrders';
import VendorEarnings from './pages/vendor/VendorEarnings';
import VendorProfile from './pages/vendor/VendorProfile';
import FarmerLogin from './farmer/FarmerLogin';
import FarmerLayout from './farmer/FarmerLayout';
import FarmerDashboard from './farmer/FarmerDashboard';
import RentEquipment from './farmer/RentEquipment';
import MyRental from './farmer/MyRental';
import SupplyProducts from './farmer/SupplyProducts';
import Agreements from './farmer/Agreements';
import FarmerProfile from './farmer/FarmerProfile';
import EmployeeLogin from './components/employee/EmployeeLogin';
import EmployeeLayout from './pages/employees/EmployeeLayout';
import EmployeeDashboard from './pages/employees/EmployeeDashboard';
import EmployeeList from './pages/employees/EmployeeList';
import AddEmployee from './pages/employees/AddEmployee';
import Attendance from './pages/employees/Attendance';
import Payroll from './pages/employees/Payroll';
import Leaves from './pages/employees/Leaves';
import EmployeeProfile from './pages/employees/EmployeeProfile';

const App = () => {
  const isSellerPath = useLocation().pathname.includes("seller");
  const isVendorPath = useLocation().pathname.includes("vendor");
  const isFarmerPath = useLocation().pathname.includes("farmer");
  const isEmployeePath = useLocation().pathname.includes("employee");
  const { showUserLogin, isSeller, isVendor, isEmployee } = useAppContext();
  const { isFarmer } = useFarmerContext();

  return (
    <div className='text-default min-h-screen text-gray-700 bg-white'>
      {!isSellerPath && !isVendorPath && !isFarmerPath && !isEmployeePath && <Navbar />}
      {showUserLogin && <Login />}

      <Toaster
        position="top-right"
        toastOptions={{
          style: { zIndex: 9999 },
        }}
      />

      <div className={`${isSellerPath || isVendorPath || isFarmerPath || isEmployeePath ? "" : "px-6 md:px-16 lg:px-24 xl:px-32"}`}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<AllProducts />} />
          <Route path="/products/:category" element={<ProductCategory />} />
          <Route path="/products/:category/:id" element={<ProductDetails />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/add-address" element={<AddAddress />} />
          <Route path="/my-orders" element={<MyOrders />} />
          
          {/* Auth (common form) */}
          <Route path='/auth/:role/:mode?' element={<AuthRouteWrapper />} />


          {/* Legacy seller routes (kept for now) */}
          <Route path='/seller-login' element={<SellerLogin />} />
          <Route path='/seller-register' element={<SellerRegister />} />

          <Route path='/seller' element={isSeller ? <SellerLayout /> : <SellerLogin />}>
            <Route index element={isSeller ? <AddProduct /> : null} />
            <Route path='product-list' element={<ProductLList />} />
            <Route path='orders' element={<Orders />} />
          </Route>

          {/* Vendor Routes */}
          <Route path='/vendor-login' element={<VendorLogin />} />
          <Route path='/vendor-register' element={<VendorRegister />} />
          <Route path='/vendor' element={isVendor ? <VendorLayout /> : <VendorLogin />}>
            <Route index element={isVendor ? <VendorDashboard /> : null} />
            <Route path='products' element={<VendorProducts />} />
            <Route path='orders' element={<VendorOrders />} />
            <Route path='earnings' element={<VendorEarnings />} />
            <Route path='profile' element={<VendorProfile />} />
          </Route>

          {/* Farmer Routes */}
          <Route path='/farmer' element={isFarmer ? <FarmerLayout /> : <FarmerLogin />}>
            <Route index element={isFarmer ? <FarmerDashboard /> : null} />
            <Route path='rent' element={isFarmer ? <RentEquipment /> : null} />
            <Route path='rentals' element={isFarmer ? <MyRental /> : null} />
            <Route path='supply' element={isFarmer ? <SupplyProducts /> : null} />
            <Route path='agreements' element={isFarmer ? <Agreements /> : null} />
            <Route path='profile' element={isFarmer ? <FarmerProfile /> : null} />
          </Route>

          {/* Employee Routes */}
          <Route path='/employee' element={isEmployee ? <EmployeeLayout /> : <EmployeeLogin />}>
            <Route index element={isEmployee ? <EmployeeDashboard /> : null} />
            <Route path='list' element={isEmployee ? <EmployeeList /> : null} />
            <Route path='add' element={isEmployee ? <AddEmployee /> : null} />
            <Route path='attendance' element={isEmployee ? <Attendance /> : null} />
            <Route path='payroll' element={isEmployee ? <Payroll /> : null} />
            <Route path='leaves' element={isEmployee ? <Leaves /> : null} />
            <Route path='profile' element={isEmployee ? <EmployeeProfile /> : null} />
          </Route>
        </Routes>
      </div>

      {!isSellerPath && !isVendorPath && !isFarmerPath && !isEmployeePath && <Footer />}
    </div>
  );
};

export default App;
