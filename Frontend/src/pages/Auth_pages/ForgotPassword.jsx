import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  FaEnvelope,
  FaKey,
  FaLock,
  FaEye,
  FaEyeSlash,
} from "react-icons/fa";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [generatedOtp, setGeneratedOtp] = useState("");
  const [otpVerified, setOtpVerified] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const [passwordData, setPasswordData] = useState({
    newPassword: "",
    confirmPassword: "",
  });

  const [passwordValidations, setPasswordValidations] = useState({
    length: false,
    uppercase: false,
    lowercase: false,
    number: false,
    special: false,
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Password validation logic
  useEffect(() => {
    const password = passwordData.newPassword;

    setPasswordValidations({
      length: password.length >= 8,
      uppercase: /[A-Z]/.test(password),
      lowercase: /[a-z]/.test(password),
      number: /[0-9]/.test(password),
      special: /[!@#$%^&*]/.test(password),
    });
  }, [passwordData.newPassword]);

  const isPasswordValid =
    Object.values(passwordValidations).every(Boolean);

  const handleRequestOtp = () => {
    if (!email) {
      setError("Please enter your email");
      return;
    }

    const otpCode = Math.floor(100000 + Math.random() * 900000).toString();
    setGeneratedOtp(otpCode);
    console.log("Generated OTP:", otpCode); // testing purpose
    setError("");
    setSuccess("OTP sent successfully!");
  };

  const handleVerifyOtp = () => {
    if (otp === generatedOtp) {
      setOtpVerified(true);
      setError("");
      setSuccess("OTP Verified! You can now reset password.");
    } else {
      setError("Invalid OTP");
      setSuccess("");
    }
  };

  const handleResetPassword = () => {
    if (!otpVerified) return;

    if (!isPasswordValid) {
      setError("Password does not meet requirements");
      return;
    }

    if (passwordData.newPassword !== passwordData.confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    setError("");
    setSuccess("Password Reset Successful!");
  };

  return (
    <div className="min-h-screen flex bg-gradient-to-br from-indigo-200 to-blue-100">

      {/* Left Panel */}
      <div className="hidden md:flex w-1/2 items-center justify-center bg-indigo-600 text-white p-12">
        <div>
          <h1 className="text-4xl font-bold mb-4">
            Reset Password
          </h1>
          <p className="text-lg opacity-90">
            Secure your EMS account in just a few steps.
          </p>
        </div>
      </div>

      {/* Right Panel */}
      <div className="flex w-full md:w-1/2 items-center justify-center p-8">
        <div className="bg-white w-full max-w-md p-8 rounded-2xl shadow-xl">

          <h2 className="text-2xl font-bold text-center text-indigo-600 mb-6">
            Forgot Password
          </h2>

          {error && (
            <p className="text-red-500 text-sm text-center mb-3">{error}</p>
          )}

          {success && (
            <p className="text-green-600 text-sm text-center mb-3">{success}</p>
          )}

          <div className="space-y-4">

            {/* Email */}
            <div className="relative">
              <FaEnvelope className="absolute left-4 top-3.5 text-gray-400" />
              <input
                type="email"
                placeholder="Enter Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-12 py-3 border rounded-xl focus:ring-2 focus:ring-indigo-400"
              />
            </div>

            <button
              onClick={handleRequestOtp}
              className="w-full bg-indigo-600 text-white py-2 rounded-xl hover:bg-indigo-700 transition"
            >
              Request OTP
            </button>

            {/* OTP */}
            <div className="relative">
              <FaKey className="absolute left-4 top-3.5 text-gray-400" />
              <input
                type="text"
                placeholder="Enter OTP"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                className="w-full pl-12 py-3 border rounded-xl focus:ring-2 focus:ring-indigo-400"
              />
            </div>

            <button
              onClick={handleVerifyOtp}
              className="w-full bg-indigo-500 text-white py-2 rounded-xl hover:bg-indigo-600 transition"
            >
              Verify OTP
            </button>

            {/* New Password */}
            <div className="relative">
              <FaLock className="absolute left-4 top-3.5 text-gray-400" />
              <input
                type={showPassword ? "text" : "password"}
                placeholder="New Password"
                disabled={!otpVerified}
                value={passwordData.newPassword}
                onChange={(e) =>
                  setPasswordData({
                    ...passwordData,
                    newPassword: e.target.value,
                  })
                }
                className={`w-full pl-12 pr-12 py-3 border rounded-xl focus:ring-2 focus:ring-indigo-400 
                ${!otpVerified ? "bg-gray-100 cursor-not-allowed" : ""}`}
              />
              <div
                className="absolute right-4 top-3.5 cursor-pointer text-gray-500"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </div>
            </div>

            {/* Confirm Password */}
            <div className="relative">
              <FaLock className="absolute left-4 top-3.5 text-gray-400" />
              <input
                type="password"
                placeholder="Confirm Password"
                disabled={!otpVerified}
                value={passwordData.confirmPassword}
                onChange={(e) =>
                  setPasswordData({
                    ...passwordData,
                    confirmPassword: e.target.value,
                  })
                }
                className={`w-full pl-12 py-3 border rounded-xl focus:ring-2 focus:ring-indigo-400 
                ${!otpVerified ? "bg-gray-100 cursor-not-allowed" : ""}`}
              />
            </div>

            {/* Reset Button */}
            <button
              onClick={handleResetPassword}
              disabled={!otpVerified || !isPasswordValid}
              className="w-full bg-indigo-600 text-white py-3 rounded-xl hover:bg-indigo-700 transition disabled:opacity-50"
            >
              Reset Password
            </button>

          </div>

          <p className="text-center text-sm text-gray-500 mt-6">
            Remembered your password?{" "}
            <Link
              to="/login"
              className="text-indigo-600 font-semibold hover:underline"
            >
              Login
            </Link>
          </p>

        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;
