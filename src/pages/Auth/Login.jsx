import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { EyeIcon, EyeSlashIcon } from "@heroicons/react/24/outline";
import api from "../../utils/api";

export default function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from || "/"; // Get redirect path or default to home
  const [form, setForm] = useState({
    email: "",
    password: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [banner, setBanner] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [focusedField, setFocusedField] = useState(null);

  const validate = (field, value) => {
    let msg = "";
    if (field === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value))
      msg = "Invalid email address";
    if (field === "password" && value.length < 8)
      msg = "Password must be at least 8 characters";
    return msg;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
    setErrors({ ...errors, [name]: validate(name, value) });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};
    Object.keys(form).forEach((field) => {
      const err = validate(field, form[field]);
      if (err) newErrors[field] = err;
    });
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) {
      setBanner({ type: "error", text: "Please fix the errors above" });
      return;
    }
    setBanner(null);
    setSubmitting(true);
    (async () => {
      try {
        const res = await api.apiFetch("/api/auth/login/", {
          method: "POST",
          body: form,
        });
        const access = res?.tokens?.access || res?.access;
        const refresh = res?.tokens?.refresh || res?.refresh;
        if (access) api.setToken(access);
        if (refresh && api.setRefreshToken) api.setRefreshToken(refresh);
        navigate(from, { replace: true }); // Redirect to intended destination
      } catch (err) {
        if (err?.data?.message) {
          // Use the specific error message from the backend
          setBanner({ type: "error", text: err.data.message });
          return;
        }
        if (err?.data && typeof err.data === "object") {
          const serverErrors = {};
          let hasFieldError = false;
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
        setBanner({ type: "error", text: err.message || "Login failed" });
        if (err?.data && typeof err.data === "object") {
          const serverErrors = {};
          let hasFieldError = false;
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
        setBanner({ type: "error", text: err.message || "Login failed" });
      } finally {
        setSubmitting(false);
      }
    })();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 flex items-center justify-center p-4 relative">
      {/* Background Pattern */}
      <div
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23e0e7ff' fill-opacity='0.1'%3E%3Ccircle cx='7' cy='7' r='1'/%3E%3Ccircle cx='37' cy='7' r='1'/%3E%3Ccircle cx='7' cy='37' r='1'/%3E%3Ccircle cx='37' cy='37' r='1'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      ></div>

      <div className="relative w-full max-w-md">
        {/* Logo/Brand Section */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-xl mb-4 shadow-lg">
            <span className="text-2xl font-bold text-white">F</span>
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Welcome back
          </h1>
          <p className="text-gray-600">Sign in to your freelance account</p>
        </div>

        {/* Main Card */}
        <div className="bg-white/80 backdrop-blur-sm p-8 rounded-2xl shadow-xl border border-white/20">
          {/* Error Banner */}
          {banner && (
            <div
              className={`mb-6 p-4 rounded-xl border ${
                banner.type === "error"
                  ? "bg-red-50 border-red-200 text-red-700"
                  : "bg-green-50 border-green-200 text-green-700"
              } animate-in fade-in duration-300`}
            >
              <div className="flex items-center gap-2">
                {banner.type === "error" ? (
                  <svg
                    className="w-5 h-5"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                      clipRule="evenodd"
                    />
                  </svg>
                ) : (
                  <svg
                    className="w-5 h-5"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clipRule="evenodd"
                    />
                  </svg>
                )}
                <span className="font-medium">{banner.text}</span>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Email Field */}
            <div className="relative">
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                onFocus={() => setFocusedField("email")}
                onBlur={() => setFocusedField(null)}
                className={`peer w-full px-4 py-3 border-2 rounded-xl bg-white/50 transition-all duration-200 placeholder-transparent focus:outline-none ${
                  errors.email
                    ? "border-red-300 focus:border-red-500"
                    : focusedField === "email" || form.email
                    ? "border-blue-500 focus:border-blue-600"
                    : "border-gray-200 focus:border-blue-500"
                }`}
                placeholder="Enter your email"
                required
              />
              <label
                className={`absolute left-4 transition-all duration-200 pointer-events-none ${
                  focusedField === "email" || form.email
                    ? "-top-2.5 text-xs bg-white px-2 font-medium"
                    : "top-3 text-gray-500"
                } ${errors.email ? "text-red-500" : "text-blue-600"}`}
              >
                Email address
              </label>
              {errors.email && (
                <p className="mt-2 text-sm text-red-600 flex items-center gap-1 animate-in fade-in duration-200">
                  <svg
                    className="w-4 h-4"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                      clipRule="evenodd"
                    />
                  </svg>
                  {errors.email}
                </p>
              )}
            </div>

            {/* Password Field */}
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                value={form.password}
                onChange={handleChange}
                onFocus={() => setFocusedField("password")}
                onBlur={() => setFocusedField(null)}
                className={`peer w-full px-4 py-3 pr-12 border-2 rounded-xl bg-white/50 transition-all duration-200 placeholder-transparent focus:outline-none ${
                  errors.password
                    ? "border-red-300 focus:border-red-500"
                    : focusedField === "password" || form.password
                    ? "border-blue-500 focus:border-blue-600"
                    : "border-gray-200 focus:border-blue-500"
                }`}
                placeholder="Enter your password"
                required
              />
              <label
                className={`absolute left-4 transition-all duration-200 pointer-events-none ${
                  focusedField === "password" || form.password
                    ? "-top-2.5 text-xs bg-white px-2 font-medium"
                    : "top-3 text-gray-500"
                } ${errors.password ? "text-red-500" : "text-blue-600"}`}
              >
                Password
              </label>
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-3 p-1 text-gray-400 hover:text-gray-600 transition-colors duration-200"
              >
                {showPassword ? (
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.878 9.878L3 3m6.878 6.878L21 21"
                    />
                  </svg>
                ) : (
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                    />
                  </svg>
                )}
              </button>
              {errors.password && (
                <p className="mt-2 text-sm text-red-600 flex items-center gap-1 animate-in fade-in duration-200">
                  <svg
                    className="w-4 h-4"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                      clipRule="evenodd"
                    />
                  </svg>
                  {errors.password}
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={submitting}
              className={`w-full py-3 px-4 rounded-xl font-semibold text-white transition-all duration-200 transform ${
                submitting
                  ? "bg-gray-400 cursor-not-allowed"
                  : "bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 hover:scale-[1.02] active:scale-[0.98] shadow-lg hover:shadow-xl"
              }`}
            >
              {submitting ? (
                <div className="flex items-center justify-center gap-2">
                  <svg
                    className="animate-spin w-5 h-5"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    ></circle>
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    ></path>
                  </svg>
                  Signing in...
                </div>
              ) : (
                "Sign in"
              )}
            </button>
          </form>

          {/* Sign Up Link */}
          <div className="mt-6 text-center">
            <p className="text-gray-600">
              Don't have an account?{" "}
              <Link
                to="/signup"
                className="font-semibold text-blue-600 hover:text-blue-700 transition-colors duration-200"
              >
                Sign up for free
              </Link>
            </p>
          </div>
        </div>

        {/* Footer Links */}
        <div className="mt-8 text-center text-sm text-gray-500">
          <p>
            By signing in, you agree to our{" "}
            <Link
              to="/terms-privacy"
              className="text-blue-600 hover:text-blue-700"
            >
              Terms of Service and Privacy Policy
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
