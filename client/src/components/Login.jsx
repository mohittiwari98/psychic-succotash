import React from 'react';
import { useAppContext } from '../context/AppContext';

const Login = () => {
    const { setShowUserLogin,setUser } = useAppContext();
    const [state, setState] = React.useState("login");
    const [name, setName] = React.useState("");
    const [email, setEmail] = React.useState("");
    const [password, setPassword] = React.useState("");
    const onSubmitHandler=async (event)=>{
        event.preventDefault();
        setUser({
            email:"test@greatstack.dev",
            name:"GreatStack"
        })
        setShowUserLogin(false)
    }

    return (
        <div 
            onClick={() => setShowUserLogin(false)} 
            className="fixed top-0 bottom-0 left-0 right-0 z-30 flex items-center justify-center bg-black/50"
        >
            <form onSubmit={onSubmitHandler}
                onClick={(e) => e.stopPropagation()} 
                className="flex flex-col gap-4 w-80 sm:w-[360px] p-8 py-12 bg-white rounded-2xl shadow-2xl border border-gray-100"
            >
                <p className="text-2xl font-semibold text-center">
                    <span className="text-[#4fbf8b]">User</span> {state === "login" ? "Login" : "Sign Up"}
                </p>

                {state === "register" && (
                    <div className="w-full flex flex-col">
                        <label className="text-gray-600 mb-1">Name</label>
                        <input 
                            type="text"
                            placeholder="Enter your name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            required
                            className="border border-gray-300 rounded-lg p-2 outline-[#4fbf8b] focus:ring-2 focus:ring-[#4fbf8b]/50"
                        />
                    </div>
                )}

                <div className="w-full flex flex-col">
                    <label className="text-gray-600 mb-1">Email</label>
                    <input 
                        type="email"
                        placeholder="Enter your email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        className="border border-gray-300 rounded-lg p-2 outline-[#4fbf8b] focus:ring-2 focus:ring-[#4fbf8b]/50"
                    />
                </div>

                <div className="w-full flex flex-col">
                    <label className="text-gray-600 mb-1">Password</label>
                    <input 
                        type="password"
                        placeholder="Enter your password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        className="border border-gray-300 rounded-lg p-2 outline-[#4fbf8b] focus:ring-2 focus:ring-[#4fbf8b]/50"
                    />
                </div>

                <p className="text-sm text-gray-500">
                    {state === "register" ? "Already have an account?" : "Don't have an account?"}{" "}
                    <span 
                        onClick={() => setState(state === "login" ? "register" : "login")} 
                        className="text-[#4fbf8b] cursor-pointer font-medium hover:underline"
                    >
                        click here
                    </span>
                </p>

                <button 
                    type="submit"
                    className="mt-2 w-full py-2 rounded-lg text-white bg-[#4fbf8b] hover:bg-[#44ae7c] transition-all font-medium shadow-md"
                >
                    {state === "register" ? "Create Account" : "Login"}
                </button>
            </form>
        </div>
    );
}

export default Login;
