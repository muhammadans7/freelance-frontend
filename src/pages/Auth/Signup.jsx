import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faUser,
  faEnvelope,
  faLock,
  faCheckCircle,
  faStar,
  faUsers,
  faBriefcase,
  faShieldAlt,
  faExclamationCircle,
  faSpinner,
  faRocket,
} from "@fortawesome/free-solid-svg-icons";
import api from "../../utils/api";

export default function Signup() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
    role: "",
  });

  const [errors, setErrors] = useState({});

  const validateField = (name, value) => {
    let error = "";
    if (!value.trim()) {
      error = `${name} is required`;
    } else if (name === "email" && !/\S+@\S+\.\S+/.test(value)) {
      error = "Invalid email format";
    } else if (name === "password" && value.length < 8) {
      error = "Password must be at least 8 characters";
    }
    return error;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
    setErrors({ ...errors, [name]: validateField(name, value) });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    let newErrors = {};
    Object.keys(form).forEach((key) => {
      const error = validateField(key, form[key]);
      if (error) newErrors[key] = error;
    });
    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      (async () => {
        setBanner(null);
        setSubmitting(true);
        try {
          const payload = {
            username: form.username,
            email: form.email,
            password: form.password,
            role: form.role,
          };
          const res = await api.apiFetch("/api/auth/signup/", {
            method: "POST",
            body: payload,
          });

          setBanner({
            type: "success",
            text:
              res.message ||
              "Signup successful — check your email for verification",
          });
          const params = new URLSearchParams();
          if (form.email) params.set("email", form.email);
          navigate(`/verify-otp?${params.toString()}`);
        } catch (err) {
          if (err?.data?.message) {
            setBanner({ type: "error", text: err.data.message });
            return;
          }
          if (err?.data && typeof err.data === "object") {
            const serverErrors = {};
            let hasFieldError = false;
            if (err.data.username) {
              serverErrors.username = err.data.username;
              hasFieldError = true;
            }
            if (err.data.email) {
              serverErrors.email = err.data.email;
              hasFieldError = true;
            }
            if (err.data.password) {
              serverErrors.password = err.data.password;
              hasFieldError = true;
            }
            if (hasFieldError) {
              setErrors((s) => ({ ...s, ...serverErrors }));
              setBanner({
                type: "error",
                text: "Please fix the highlighted errors.",
              });
              return;
            }
          }
          setBanner({ type: "error", text: err.message || "Signup failed" });
        } finally {
          setSubmitting(false);
        }
      })();
    }
  };
  const [banner, setBanner] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
      <div className="min-h-screen flex flex-col lg:flex-row">
        {/* Left Side - Marketing Content */}
        <div className="flex-1 bg-gradient-to-br from-blue-600 via-purple-600 to-indigo-700 p-8 lg:p-12 flex items-center justify-center relative overflow-hidden">
          {/* Background decorations */}
          <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 via-purple-500/20 to-indigo-500/20"></div>
          <div className="absolute top-10 lg:top-20 left-10 lg:left-20 w-24 lg:w-32 h-24 lg:h-32 bg-white/10 rounded-full blur-xl"></div>
          <div className="absolute bottom-20 lg:bottom-40 right-10 lg:right-20 w-32 lg:w-48 h-32 lg:h-48 bg-white/10 rounded-full blur-xl"></div>

          <div className="relative z-10 max-w-md text-white text-center lg:text-left">
            {/* Hero Content */}
            <div className="mb-8 lg:mb-12">
              <div className="inline-flex items-center justify-center w-16 lg:w-20 h-16 lg:h-20 bg-white/20 rounded-2xl backdrop-blur-sm mb-6 lg:mb-8">
                <FontAwesomeIcon
                  icon={faRocket}
                  className="h-8 lg:h-10 w-8 lg:w-10 text-white"
                />
              </div>

              <h1 className="text-3xl lg:text-4xl font-bold mb-4 lg:mb-6 leading-tight">
                Join the Future of
                <span className="block bg-gradient-to-r from-yellow-300 to-orange-300 bg-clip-text text-transparent">
                  Freelancing
                </span>
              </h1>

              <p className="text-lg lg:text-xl text-blue-100 mb-6 lg:mb-8 leading-relaxed">
                Connect with top clients, work on amazing projects, and build
                the career you've always wanted.
              </p>
            </div>

            {/* Features */}
            <div className="hidden lg:block space-y-6">
              <div className="flex items-center space-x-4">
                <div className="flex-shrink-0 w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center backdrop-blur-sm">
                  <FontAwesomeIcon
                    icon={faUsers}
                    className="h-5 w-5 text-white"
                  />
                </div>
                <div>
                  <h3 className="font-semibold text-lg">
                    50,000+ Active Users
                  </h3>
                  <p className="text-blue-100">
                    Join a thriving community of professionals
                  </p>
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <div className="flex-shrink-0 w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center backdrop-blur-sm">
                  <FontAwesomeIcon
                    icon={faShieldAlt}
                    className="h-5 w-5 text-white"
                  />
                </div>
                <div>
                  <h3 className="font-semibold text-lg">Secure Payments</h3>
                  <p className="text-blue-100">
                    Bank-grade security for all transactions
                  </p>
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <div className="flex-shrink-0 w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center backdrop-blur-sm">
                  <FontAwesomeIcon
                    icon={faStar}
                    className="h-5 w-5 text-white"
                  />
                </div>
                <div>
                  <h3 className="font-semibold text-lg">5-Star Experience</h3>
                  <p className="text-blue-100">
                    Rated #1 freelance platform by users
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side - Form */}
        <div className="flex-1 flex items-center justify-center p-8 lg:p-12 bg-white">
          <div className="w-full max-w-md">
            {/* Form Header */}
            <div className="text-center mb-6 lg:mb-8">
              <div className="inline-flex items-center px-3 py-1 rounded-full bg-gradient-to-r from-blue-50 to-purple-50 border border-blue-200 mb-4">
                <div className="flex items-center space-x-1">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                  <span className="text-xs font-medium text-blue-700">
                    Join 50,000+ professionals
                  </span>
                </div>
              </div>

              <h2 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-3">
                Start Building Your
                <span className="block bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  Success Story
                </span>
              </h2>
            </div>
            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-6">
              {banner && (
                <div
                  className={`px-4 py-3 rounded-lg border ${
                    banner.type === "success"
                      ? "bg-green-50 border-green-200 text-green-800"
                      : "bg-red-50 border-red-200 text-red-800"
                  }`}
                >
                  <div className="flex">
                    <div className="flex-shrink-0">
                      <FontAwesomeIcon
                        icon={
                          banner.type === "success"
                            ? faCheckCircle
                            : faExclamationCircle
                        }
                        className="h-5 w-5"
                      />
                    </div>
                    <div className="ml-3">
                      <p className="text-sm font-medium">{banner.text}</p>
                    </div>
                  </div>
                </div>
              )}

              {/* Username Field */}
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-gray-700">
                  Username
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <FontAwesomeIcon
                      icon={faUser}
                      className="h-5 w-5 text-gray-400"
                    />
                  </div>
                  <input
                    name="username"
                    type="text"
                    value={form.username}
                    onChange={handleChange}
                    className={`block w-full pl-12 pr-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200 ${
                      errors.username
                        ? "border-red-300 bg-red-50"
                        : "border-gray-300 hover:border-gray-400 focus:bg-white"
                    }`}
                  />
                </div>
                {errors.username && (
                  <p className="text-red-600 text-sm flex items-center mt-1">
                    <FontAwesomeIcon
                      icon={faExclamationCircle}
                      className="h-4 w-4 mr-2"
                    />
                    {errors.username}
                  </p>
                )}
              </div>

              {/* Email Field */}
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-gray-700">
                  Email Address
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <FontAwesomeIcon
                      icon={faEnvelope}
                      className="h-5 w-5 text-gray-400"
                    />
                  </div>
                  <input
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    className={`block w-full pl-12 pr-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200 ${
                      errors.email
                        ? "border-red-300 bg-red-50"
                        : "border-gray-300 hover:border-gray-400 focus:bg-white"
                    }`}
                  />
                </div>
                {errors.email && (
                  <p className="text-red-600 text-sm flex items-center mt-1">
                    <FontAwesomeIcon
                      icon={faExclamationCircle}
                      className="h-4 w-4 mr-2"
                    />
                    {errors.email}
                  </p>
                )}
              </div>

              {/* Password Field */}
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-gray-700">
                  Password
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <FontAwesomeIcon
                      icon={faLock}
                      className="h-5 w-5 text-gray-400"
                    />
                  </div>
                  <input
                    name="password"
                    type="password"
                    value={form.password}
                    onChange={handleChange}
                    className={`block w-full pl-12 pr-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200 ${
                      errors.password
                        ? "border-red-300 bg-red-50"
                        : "border-gray-300 hover:border-gray-400 focus:bg-white"
                    }`}
                  />
                </div>
                {errors.password && (
                  <p className="text-red-600 text-sm flex items-center mt-1">
                    <FontAwesomeIcon
                      icon={faExclamationCircle}
                      className="h-4 w-4 mr-2"
                    />
                    {errors.password}
                  </p>
                )}
                <p className="text-xs text-gray-500">
                  Must be at least 8 characters long
                </p>
              </div>

              {/* Role Selection */}
              <div className="space-y-3">
                <label className="block text-sm font-semibold text-gray-700">
                  I want to join as
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setForm({ ...form, role: "freelancer" })}
                    className={`relative flex flex-col items-center p-4 border-2 rounded-lg transition-all duration-200 ${
                      form.role === "freelancer"
                        ? "border-blue-500 bg-blue-50 text-blue-700 shadow-md"
                        : "border-gray-300 hover:border-gray-400 text-gray-600 bg-white hover:bg-gray-50"
                    }`}
                  >
                    <FontAwesomeIcon
                      icon={faBriefcase}
                      className="h-6 w-6 mb-2"
                    />
                    <span className="text-sm font-semibold">Freelancer</span>
                    <span className="text-xs text-center mt-1 opacity-80">
                      Work on projects
                    </span>
                    {form.role === "freelancer" && (
                      <div className="absolute -top-2 -right-2">
                        <div className="bg-blue-500 rounded-full p-1">
                          <FontAwesomeIcon
                            icon={faCheckCircle}
                            className="h-3 w-3 text-white"
                          />
                        </div>
                      </div>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => setForm({ ...form, role: "client" })}
                    className={`relative flex flex-col items-center p-4 border-2 rounded-lg transition-all duration-200 ${
                      form.role === "client"
                        ? "border-blue-500 bg-blue-50 text-blue-700 shadow-md"
                        : "border-gray-300 hover:border-gray-400 text-gray-600 bg-white hover:bg-gray-50"
                    }`}
                  >
                    <FontAwesomeIcon icon={faUsers} className="h-6 w-6 mb-2" />
                    <span className="text-sm font-semibold">Client</span>
                    <span className="text-xs text-center mt-1 opacity-80">
                      Hire talent
                    </span>
                    {form.role === "client" && (
                      <div className="absolute -top-2 -right-2">
                        <div className="bg-blue-500 rounded-full p-1">
                          <FontAwesomeIcon
                            icon={faCheckCircle}
                            className="h-3 w-3 text-white"
                          />
                        </div>
                      </div>
                    )}
                  </button>
                </div>
                {errors.role && (
                  <p className="text-red-600 text-sm flex items-center mt-1">
                    <FontAwesomeIcon
                      icon={faExclamationCircle}
                      className="h-4 w-4 mr-2"
                    />
                    {errors.role}
                  </p>
                )}
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={submitting}
                className={`w-full flex justify-center py-3 px-6 border border-transparent rounded-lg shadow-md text-sm font-semibold text-white transition duration-200 ${
                  submitting
                    ? "bg-gray-400 cursor-not-allowed"
                    : "bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transform hover:scale-105"
                }`}
              >
                {submitting ? (
                  <div className="flex items-center">
                    <FontAwesomeIcon
                      icon={faSpinner}
                      className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
                    />
                    Creating your account...
                  </div>
                ) : (
                  "Create Account"
                )}
              </button>

              {/* Terms */}
              <div className="text-center">
                <div className="flex items-center justify-center space-x-2 text-sm text-gray-600 mb-4">
                  <FontAwesomeIcon
                    icon={faShieldAlt}
                    className="h-4 w-4 text-green-500"
                  />
                  <span>
                    By signing up, you agree to our{" "}
                    <Link
                      to="/terms"
                      className="text-blue-600 hover:text-blue-500 underline font-medium"
                    >
                      Terms
                    </Link>{" "}
                    and{" "}
                    <Link
                      to="/privacy"
                      className="text-blue-600 hover:text-blue-500 underline font-medium"
                    >
                      Privacy Policy
                    </Link>
                  </span>
                </div>
              </div>
            </form>

            {/* Login Link */}
            <div className="text-center pt-6 border-t border-gray-100">
              <p className="text-sm text-gray-600">
                Already have an account?{" "}
                <Link
                  to="/login"
                  className="font-semibold text-blue-600 hover:text-blue-500"
                >
                  Sign in here
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
