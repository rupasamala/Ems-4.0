import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  FaUser,
  FaEnvelope,
  FaLock,
  FaBuilding,
  FaEye,
  FaEyeSlash,
} from "react-icons/fa";
import { MdAccessTime } from "react-icons/md";

const Signup = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    department: "",
    timezone: "",
    password: "",
    confirmPassword: "",
  });

  const [passwordValidations, setPasswordValidations] = useState({
    length: false,
    uppercase: false,
    lowercase: false,
    number: false,
    special: false,
  });

  const [isTypingPassword, setIsTypingPassword] = useState(false);

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [error, setError] = useState("");

  // ✅ Auto detect timezone
  useEffect(() => {
    const userTimezone = Intl.DateTimeFormat().resolvedOptions().timeZone;

    if (userTimezone.includes("Asia")) {
      setFormData((prev) => ({ ...prev, timezone: "IST" }));
    } else if (userTimezone.includes("America")) {
      setFormData((prev) => ({ ...prev, timezone: "EST" }));
    }
  }, []);

  // ✅ Password validation logic
  useEffect(() => {
    const password = formData.password;

    if (password.length > 0) {
      setIsTypingPassword(true);
    } else {
      setIsTypingPassword(false);
    }

    setPasswordValidations({
      length: password.length >= 8,
      uppercase: /[A-Z]/.test(password),
      lowercase: /[a-z]/.test(password),
      number: /[0-9]/.test(password),
      special: /[!@#$%^&*]/.test(password),
    });
  }, [formData.password]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const isPasswordValid =
    Object.values(passwordValidations).every(Boolean);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!isPasswordValid) {
      setError("Password does not meet requirements");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    setError("");
    console.log(formData);
  };

  return (
    <div className="min-h-screen flex bg-gradient-to-br from-indigo-200 to-blue-100">

      {/* Left Panel */}
      <div className="hidden md:flex w-1/2 items-center justify-center bg-indigo-600 text-white p-12">
        <div>
          <h1 className="text-4xl font-bold mb-4">
            Welcome to EMS
          </h1>
          <p className="text-lg opacity-90">
            Manage attendance, projects, and productivity
            in one powerful platform.
          </p>
        </div>
      </div>

      {/* Right Form */}
      <div className="flex w-full md:w-1/2 items-center justify-center p-8">
        <div className="bg-white w-full max-w-md p-8 rounded-2xl shadow-xl">

          <h2 className="text-2xl font-bold text-center text-indigo-600 mb-6">
            Create Account
          </h2>

          {error && (
            <p className="text-red-500 text-sm text-center mb-4">
              {error}
            </p>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">

            {/* Name */}
            <div className="relative">
              <FaUser className="absolute left-4 top-3.5 text-gray-400" />
              <input
                type="text"
                name="name"
                placeholder="Full Name"
                required
                onChange={handleChange}
                className="w-full pl-12 py-3 border rounded-xl focus:ring-2 focus:ring-indigo-400"
              />
            </div>

            {/* Email */}
            <div className="relative">
              <FaEnvelope className="absolute left-4 top-3.5 text-gray-400" />
              <input
                type="email"
                name="email"
                placeholder="Email"
                required
                onChange={handleChange}
                className="w-full pl-12 py-3 border rounded-xl focus:ring-2 focus:ring-indigo-400"
              />
            </div>

            {/* Department */}
            <div className="relative">
              <FaBuilding className="absolute left-4 top-3.5 text-gray-400" />
              <select
                name="department"
                required
                onChange={handleChange}
                className="w-full pl-12 py-3 border rounded-xl focus:ring-2 focus:ring-indigo-400"
              >
                <option value="">Select Department</option>
                <option value="Product">Product</option>
                <option value="Designer">Designer</option>
                <option value="Developer">Developer</option>
              </select>
            </div>

            {/* Timezone */}
            <div className="relative">
              <MdAccessTime className="absolute left-4 top-3.5 text-gray-400" />
              <select
                name="timezone"
                value={formData.timezone}
                onChange={handleChange}
                className="w-full pl-12 py-3 border rounded-xl focus:ring-2 focus:ring-indigo-400"
              >
                <option value="IST">IST</option>
                <option value="EST">EST</option>
              </select>
            </div>

            {/* Password */}
            <div className="relative">
              <FaLock className="absolute left-4 top-3.5 text-gray-400" />
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="Password"
                required
                onChange={handleChange}
                className="w-full pl-12 pr-12 py-3 border rounded-xl focus:ring-2 focus:ring-indigo-400"
              />
              <div
                className="absolute right-4 top-3.5 cursor-pointer text-gray-500"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </div>
            </div>

            {/* Password Rules (Only show when typing) */}
            {isTypingPassword && (
              <div className="text-xs space-y-1 mt-1">
                <p className={passwordValidations.length ? "text-green-600" : "text-red-500"}>
                  • At least 8 characters
                </p>
                <p className={passwordValidations.uppercase ? "text-green-600" : "text-red-500"}>
                  • One uppercase letter
                </p>
                <p className={passwordValidations.lowercase ? "text-green-600" : "text-red-500"}>
                  • One lowercase letter
                </p>
                <p className={passwordValidations.number ? "text-green-600" : "text-red-500"}>
                  • One number
                </p>
                <p className={passwordValidations.special ? "text-green-600" : "text-red-500"}>
                  • One special character (!@#$%^&*)
                </p>
              </div>
            )}

            {/* Confirm Password */}
            <div className="relative">
              <FaLock className="absolute left-4 top-3.5 text-gray-400" />
              <input
                type={showConfirmPassword ? "text" : "password"}
                name="confirmPassword"
                placeholder="Confirm Password"
                required
                onChange={handleChange}
                className="w-full pl-12 pr-12 py-3 border rounded-xl focus:ring-2 focus:ring-indigo-400"
              />
              <div
                className="absolute right-4 top-3.5 cursor-pointer text-gray-500"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              >
                {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
              </div>
            </div>

            <button
              type="submit"
              disabled={!isPasswordValid}
              className="w-full bg-indigo-600 text-white py-3 rounded-xl hover:bg-indigo-700 transition disabled:opacity-50"
            >
              Sign Up
            </button>

          </form>

          <p className="text-center text-sm text-gray-500 mt-5">
            Already have an account?{" "}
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

export default Signup;
