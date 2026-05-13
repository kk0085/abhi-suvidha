import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Forget() {

    const navigate = useNavigate();

    // States
    const [mobile, setMobile] = useState("");
    const [email, setEmail] = useState("");
    const [otp, setOtp] = useState("");
    const [otpSent, setOtpSent] = useState(false);

    // Send OTP
    const handleSendOtp = () => {

        if (!mobile || !email) {
            alert("Please enter Mobile Number and Email ID");
            return;
        }

        // Dummy OTP
        alert("OTP Sent Successfully");

        setOtpSent(true);
    };

    // Verify OTP
    const handleVerifyOtp = () => {

        if (otp === "1234") {
            alert("OTP Verified Successfully");
        } else {
            alert("Invalid OTP");
        }
    };

    return (
        <section className="min-h-screen bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center p-2">

            {/* Main Card */}
            <div className="w-full max-w-md md:max-w-lg bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-200">

                {/* Form Area */}
                <div className="px-5 sm:px-6 md:px-8 pt-8 pb-6 text-center">

                    {/* Icon */}
                    <div className="w-14 h-14 bg-blue-500 rounded-full flex items-center justify-center text-white text-2xl mx-auto shadow mb-4">
                        🔒
                    </div>

                    {/* Heading */}
                    <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mb-7">
                        Forget Login Id
                    </h1>

                    {/* Mobile Number */}
                    <div className="mb-4 text-left">

                        <input
                            type="text"
                            placeholder="Mobile Number"
                            value={mobile}
                            onChange={(e) => setMobile(e.target.value)}
                            className="w-full h-11 border border-gray-300 rounded-lg px-4 text-sm focus:outline-none focus:ring-2 focus:ring-blue-200"
                        />

                        {!mobile && (
                            <p className="text-red-500 text-xs mt-1">
                                Mobile number is required
                            </p>
                        )}
                    </div>

                    {/* Email ID */}
                    <div className="mb-4 text-left">

                        <input
                            type="email"
                            placeholder="Email ID"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full h-11 border border-gray-300 rounded-lg px-4 text-sm focus:outline-none focus:ring-2 focus:ring-blue-200"
                        />

                        {!email && (
                            <p className="text-red-500 text-xs mt-1">
                                Email ID is required
                            </p>
                        )}
                    </div>

                    {/* OTP Input */}
                    {otpSent && (

                        <div className="mb-5 text-left">

                            <input
                                type="text"
                                placeholder="Enter OTP"
                                value={otp}
                                onChange={(e) => setOtp(e.target.value)}
                                className="w-full h-11 border border-gray-300 rounded-lg px-4 text-sm focus:outline-none focus:ring-2 focus:ring-green-200"
                            />

                            {!otp && (
                                <p className="text-red-500 text-xs mt-1">
                                    OTP is required
                                </p>
                            )}
                        </div>
                    )}

                    {/* Buttons */}
                    <div className="flex justify-center gap-4 flex-wrap">

                        {/* Back Button */}
                        <button
                            onClick={() => navigate("/login")}
                            className="bg-blue-500 hover:bg-blue-600 text-white text-sm font-semibold px-6 py-2 rounded-lg shadow transition-all duration-300"
                        >
                            Go Back
                        </button>

                        {/* Send OTP Button */}
                        {!otpSent ? (

                            <button
                                onClick={handleSendOtp}
                                className="bg-blue-500 hover:bg-blue-600 text-white text-sm font-semibold px-6 py-2 rounded-lg shadow transition-all duration-300"
                            >
                                Send OTP
                            </button>

                        ) : (

                            <button
                                onClick={handleVerifyOtp}
                                className="bg-green-500 hover:bg-green-600 text-white text-sm font-semibold px-6 py-2 rounded-lg shadow transition-all duration-300"
                            >
                                Verify OTP
                            </button>
                        )}
                    </div>
                </div>

                {/* Footer */}
                <div className="border-t border-gray-200 bg-gray-50 px-4 py-4">

                    {/* Top Info */}
                    <div className="flex justify-between items-center text-blue-600 text-[11px] mb-4">
                        <span>📍 Mobile</span>
                        <span>📍 Email</span>
                        <span>IP:</span>
                    </div>

                    {/* Contact */}
                    <div className="flex flex-wrap justify-between items-center gap-2 text-blue-600 text-[11px] mb-4">

                        <span>📞 9024761395</span>

                        <span>
                            <a href="#" className="hover:underline">
                                ✉️ support@abhisuvidhaa.com
                            </a>
                        </span>

                        <span>
                            <a href="#" className="hover:underline">
                                🌐 abhisuvidhaa.in
                            </a>
                        </span>
                    </div>

                    <hr className="border-gray-300 mb-3" />

                    {/* Policies */}
                    <div className="flex flex-wrap justify-center gap-3 text-[11px] text-gray-700 mb-3">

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
                    <div className="flex flex-wrap justify-center items-center gap-2 mb-3">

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

                        <span className="text-blue-500 font-bold text-xs">
                            ABHI Suvidhaa
                        </span>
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

export default Forget;