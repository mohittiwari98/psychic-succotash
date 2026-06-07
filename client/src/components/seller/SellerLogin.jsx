import React, { useEffect, useState } from 'react'
import { useAppContext } from '../../context/AppContext'
import { loginSeller } from '../../api/sellerApi'
import toast from 'react-hot-toast'
import { useNavigate } from 'react-router-dom'

const SellerLogin = () => {
    const { isSeller, setIsSeller, navigate } = useAppContext()
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);

    const onSubmitHandler = async (event) => {
        event.preventDefault();
        
        if (!email || !password) {
            toast.error("Please fill in all fields");
            return;
        }

        try {
            setLoading(true);
            const res = await loginSeller({ email, password });
            
            if (res.data.success) {
                localStorage.setItem("sellerId", res.data.seller._id);
                setIsSeller(true);
                toast.success("Login successful!");
            } else {
                toast.error(res.data.message || "Login failed");
            }
        } catch (error) {
            console.error("Login error:", error);
            toast.error(error.response?.data?.message || "Login failed. Please try again.");
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        if (isSeller) {
            navigate("/seller");
        }
    }, [isSeller, navigate]);

    return !isSeller && (
        <form onSubmit={onSubmitHandler} className='min-h-screen flex items-center text-sm text-gray-600'>
            <div className='flex flex-col gap-5 m-auto items-start p-8 py-12 min-w-80 sm:min-w-88 rounded-lg shadow-xl border border-gray-200'>
                <p className='text-2xl font-medium m-auto'><span className='text-[#4fbf8b]'>Seller</span> Login</p>
                <div className='w-full'>
                    <p>Email</p>
                    <input 
                        onChange={(e) => setEmail(e.target.value)} 
                        value={email} 
                        type="email" 
                        placeholder='enter your email' 
                        className='border border-gray-200 rounded w-full p-2 mt-1 outline-[#4fbf8b]' 
                        required 
                    />
                </div>
                <div className='w-full'>
                    <p>Password</p>
                    <input 
                        onChange={(e) => setPassword(e.target.value)} 
                        value={password} 
                        type="password" 
                        placeholder='enter your password' 
                        className='border border-gray-200 rounded w-full p-2 mt-1 outline-[#4fbf8b]' 
                        required 
                    />
                </div>
                <button 
                    type="submit" 
                    disabled={loading}
                    className='bg-[#4fbf8b] text-white w-full py-2 rounded-md cursor-pointer hover:bg-[#3da873] transition-colors disabled:opacity-50'
                >
                    {loading ? "Logging in..." : "Login"}
                </button>
                <p className="text-sm text-gray-500 mt-2">
                    Don't have an account?{" "}
                    <span 
                        onClick={() => navigate("/seller-register")}
                        className="text-[#4fbf8b] cursor-pointer hover:underline"
                    >
                        Register here
                    </span>
                </p>
            </div>
        </form>
    )
}

export default SellerLogin
