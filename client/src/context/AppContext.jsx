import { createContext, useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { dummyProducts } from "../assets/assets";
import toast from "react-hot-toast";


export const AppContext=createContext();


export const AppContextProvider=({children})=>{
    const currency=import.meta.env.VITE_CURRENCY;
    const navigate=useNavigate();
    const [user,setUser]=useState(null);
    const [isSeller,setIsSeller]=useState(false);
    const [isVendor,setIsVendor]=useState(false);
    const [isEmployee,setIsEmployee]=useState(false);
    const [showUserLogin,setShowUserLogin]=useState(false);
    const [vendorOrders,setVendorOrders]=useState([]);
    const [products,setProducts]=useState([]);
    const [cartItems,setCartItems]=useState({});
    const [searchQuery,setSearchQuery]=useState({});
    const [sellerData, setSellerData] = useState(null);

    // Check for existing seller session
    useEffect(() => {
        const sellerId = localStorage.getItem("sellerId");
        if (sellerId) {
            setIsSeller(true);
        }
        
        const vendorId = localStorage.getItem("vendorId");
        if (vendorId) {
            setIsVendor(true);
        }
        
        const employeeId = localStorage.getItem("employeeId");
        if (employeeId) {
            setIsEmployee(true);
        }
    }, []);

    //fetch products from backend based on category
    const fetchProducts=async (category)=>{
        setProducts(dummyProducts)
    }
    //All products to cart
    const addToCart=(itemId)=>{
        console.log("Clicked Add");  // 👈 add this
        let cartData=structuredClone(cartItems);
        if(cartData[itemId]){
            cartData[itemId]+=1;
        }else{
            cartData[itemId]=1;
        }
        setCartItems(cartData);
        toast.success("Item added to cart");
    }
    //update cart item quantity
    const updateCartItem=(itemId,quantity)=>{
        let cartData=structuredClone(cartItems);
        cartData[itemId]=quantity;
        setCartItems(cartData);
        toast.success("Cart updated");
    }
    useEffect(()=>{
        fetchProducts();
    },[])
    //remove prroduct from cart
        const removeFromCart=(itemId)=>{
            let cartData=structuredClone(cartItems);
           if(cartData[itemId]){
            cartData[itemId]-=1;
            if(cartData[itemId]===0){
                delete cartData[itemId];
            }
        }
        setCartItems(cartData);
        toast.success("Item removed from cart");
    }
    //Get cart item count
    const getCartCount=()=>{
        let totalCount=0;
        for(const item in cartItems){
            totalCount+=cartItems[item];
        }
        return totalCount;
    }
    //get cart total amount
    const getCartAmount=()=>{
        let totalAmount=0;
        for(const items in cartItems){
            let itemInfo=products.find((product)=>product._id===items);
            if(cartItems[items]>0){
                totalAmount+=itemInfo.offerPrice * cartItems[items]
            }
        }
        return Math.floor(totalAmount*100)/100;
    }

    // Seller logout
    const sellerLogout = () => {
        localStorage.removeItem("sellerId");
        setIsSeller(false);
        setSellerData(null);
        navigate("/seller-login");
        toast.success("Logged out successfully");
    };

    const value={
        navigate,
        user,
        setUser,
        isSeller,
        setIsSeller,
        isVendor,
        setIsVendor,
        isEmployee,
        setIsEmployee,
        vendorOrders,
        setVendorOrders,
        showUserLogin,
        setShowUserLogin,
        products,
        currency,
        addToCart,
        updateCartItem,
        removeFromCart,
        cartItems,
        searchQuery,
        setSearchQuery,
        getCartAmount,
        getCartCount,
        sellerData,
        setSellerData,
        sellerLogout
    };
    return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}
export const useAppContext=()=>{
    return useContext(AppContext);
}
