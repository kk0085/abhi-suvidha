import { useNavigate } from "react-router-dom";

function Login() {

    const navigate = useNavigate();

    return (
        <section className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-200 flex items-center justify-center p-4 md:p-6">

            {/* Main Card */}
            <div className="w-full max-w-md bg-white rounded-[2rem] shadow-2xl overflow-hidden border border-gray-100">

                {/* Login Area */}
                <div className="px-8 md:px-12 pt-12 pb-10 text-center">

                    {/* Icon */}
                    <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center text-white text-3xl mx-auto shadow-md mb-5">
                        👤
                    </div>

                    {/* Heading */}
                    <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-8">
                        Sign In
                    </h1>

                    {/* Login Input */}
                    <div className="text-left mb-3 relative">
                        <label className="absolute -top-2 left-4 bg-white px-2 text-sm text-gray-600">
                            Login Id / Mobile
                        </label>

                        <input
                            type="text"
                            placeholder="Enter Login Id"
                            className="w-full h-12 border-2 border-blue-400 rounded-lg bg-white px-4 text-base focus:outline-none focus:ring-2 focus:ring-blue-200"
                        />
                    </div>

                    {/* Error */}
                    <p className="text-red-500 text-left text-sm mb-4">
                        Login / Mobile ID required
                    </p>

                    {/* Forgot Login */}
                    <div className="text-right text-sm mb-3 text-gray-600">
                        Forgot Login Id?{" "}
                        <button
                            onClick={() => navigate("/forget")}
                            className="text-blue-500 font-medium hover:underline"
                        >
                            Recover Now
                        </button>
                    </div>

                    {/* Password */}
                    <div className="relative mb-4">
                        <input
                            type="password"
                            placeholder="Password"
                            className="w-full h-12 border border-gray-300 rounded-lg bg-white px-4 pr-12 text-base placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-200"
                        />

                        <button
                            type="button"
                            className="absolute right-4 top-1/2 -translate-y-1/2 text-xl text-gray-500 hover:text-blue-500"
                        >
                            👁️
                        </button>
                    </div>

                    {/* Forgot Password */}
                    <div className="text-right text-sm mb-6 text-gray-600">
                        Forgot password?{" "}
                        <button
                            onClick={() => navigate("/password")}
                            className="text-blue-500 font-medium hover:underline"
                        >
                            Recover Now
                        </button>
                    </div>

                    {/* Login Button */}
                    <button
                        className="w-full h-12 bg-blue-500 hover:bg-blue-600 text-white text-base font-semibold rounded-lg shadow-md transition-all duration-300"
                    >
                        Login
                    </button>
                </div>

                {/* Footer */}
                <div className="border-t border-gray-200 bg-gray-50 px-5 py-6">

                    {/* Top Info */}
                    <div className="flex flex-wrap justify-between items-center text-blue-600 text-xs md:text-sm gap-3 mb-5">
                        <span>📍 mobile</span>
                        <span>📍 Email</span>
                        <span>IP: </span>
                    </div>

                    {/* Contact */}
                    <div className="flex flex-wrap justify-center md:justify-between items-center gap-4 text-blue-600 text-xs md:text-sm mb-5">

                        <span className="flex items-center gap-1">
                            📞 9024761395
                        </span>

                        <span className="flex items-center gap-1">
                            ✉️ support@abhisuvidha.com
                        </span>

                        <span className="flex items-center gap-1">
                            🌐 abhisuvidha.in
                        </span>
                    </div>

                    <hr className="border-gray-300 mb-4" />

                    {/* Policies */}
                    <div className="flex flex-wrap justify-center gap-4 text-xs md:text-sm text-gray-700 mb-4">

                        <a href="#" className="hover:text-blue-500 transition">
                            Privacy Policy
                        </a>

                        <a href="#" className="hover:text-blue-500 transition">
                            Refund Policy
                        </a>

                        <a href="#" className="hover:text-blue-500 transition">
                            Terms & Conditions
                        </a>
                    </div>

                    {/* Social */}
                    <div className="flex flex-wrap justify-center items-center gap-3 mb-4">

                        <span className="font-semibold text-sm text-gray-800">
                            Follow us:
                        </span>

                        <div className="flex gap-2 text-blue-500 text-lg">
                            <span>📘</span>
                            <span>🐦</span>
                            <span>💼</span>
                            <span>📸</span>
                            <span>▶️</span>
                        </div>

                        <span className="text-blue-500 font-bold text-sm">
                            ABHI Suvidha
                        </span>
                    </div>

                    <hr className="border-gray-300 mb-4" />

                    {/* Copyright */}
                    <p className="text-center text-xs md:text-sm text-gray-500">
                        © 2026 ABHI Suvidhaa. All rights reserved.
                    </p>
                </div>
            </div>
        </section>
    );
}

export default Login;