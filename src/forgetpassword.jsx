import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Forgetpassword() {

    const navigate = useNavigate();

    // States
    const [newPassword, setNewPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    // Change Password Function
    const handleChangePassword = () => {

        if (!newPassword || !confirmPassword) {
            alert("Please fill all fields");
            return;
        }

        if (newPassword !== confirmPassword) {
            alert("Passwords do not match");
            return;
        }

        alert("Password Changed Successfully");

        // Redirect Login Page
        navigate("/login");
    };

    return (
        <section className="min-h-screen bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center p-3">

            {/* Main Card */}
            <div className="w-full max-w-sm md:max-w-md bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-200">

                {/* Form Area */}
                <div className="px-8 md:px-10 pt-10 pb-8 text-center">

                    {/* Icon */}
                    <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center text-white text-3xl mx-auto shadow-lg mb-6">
                        <span className="text-3xl">🔑</span>
                    </div>

                    {/* Heading */}
                    <h1 className="text-xl md:text-3xl font-bold text-gray-800 mb-8">
                        Create New Password
                    </h1>

                    {/* New Password */}
                    <div className="mb-4 text-left">

                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            New Password
                        </label>

                        <input
                            type="password"
                            placeholder="Enter New Password"
                            value={newPassword}
                            onChange={(e) => setNewPassword(e.target.value)}
                            className="w-full h-11 border border-gray-300 rounded-lg px-4 text-sm focus:outline-none focus:ring-2 focus:ring-blue-200"
                        />
                    </div>

                    {/* Confirm Password */}
                    <div className="mb-6 text-left">

                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Confirm Password
                        </label>

                        <input
                            type="password"
                            placeholder="Confirm Password"
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            className="w-full h-11 border border-gray-300 rounded-lg px-4 text-sm focus:outline-none focus:ring-2 focus:ring-blue-200"
                        />
                    </div>

                    {/* Buttons */}
                    <div className="flex justify-center gap-4">

                        {/* Back Button */}
                        <button
                            onClick={() => navigate("/forget")}
                            className="bg-gray-400 hover:bg-gray-500 text-white text-sm font-semibold px-5 py-2 rounded-lg shadow transition-all duration-300"
                        >
                            Go Back
                        </button>

                        {/* Change Password */}
                        <button
                            onClick={handleChangePassword}
                            className="bg-blue-500 hover:bg-blue-600 text-white text-sm font-semibold px-5 py-2 rounded-lg shadow transition-all duration-300"
                        >
                            Change Password
                        </button>
                    </div>
                </div>

                {/* Footer */}
                <div className="border-t border-gray-200 bg-gray-50 px-4 py-4">

                    {/* Contact */}
                    <div className="flex flex-wrap justify-between items-center gap-2 text-blue-600 text-[11px] mb-4">

                        <span>📞 9024761395</span>

                        <span>
                            ✉️ support@abhisuvidhaa.com
                        </span>

                        <span>
                            🌐 abhisuvidhaa.in
                        </span>
                    </div>

                    <hr className="border-gray-300 mb-3" />

                    {/* Social */}
                    <div className="flex justify-center items-center gap-2 mb-3">

                        <span className="font-semibold text-xs text-gray-800">
                            Follow us:
                        </span>

                        <div className="flex gap-2 text-blue-500 text-sm">
                            <span>📘</span>
                            <span>🐦</span>
                            <span>💼</span>
                            <span>📸</span>
                            <span>▶️</span>
                        </div>
                    </div>

                    <hr className="border-gray-300 mb-3" />

                    {/* Copyright */}
                    <p className="text-center text-[11px] text-gray-500">
                        © 2026 ABHI Suvidha. All rights reserved.
                    </p>
                </div>
            </div>
        </section>
    );
}

export default Forgetpassword;