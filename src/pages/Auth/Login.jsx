import { useState } from "react";
import Input from "../../components/ui/Input";
import Button from "../../components/ui/Button";
import MainLayout from "../../components/layout/MainLayout";
import { Link, useNavigate } from "react-router-dom";
import api from "../../utils/api";

export default function Login() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState({});
  const [banner, setBanner] = useState(null);
  const [submitting, setSubmitting] = useState(false);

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
        navigate("/");
      } catch (err) {
        if (err?.data?.message) {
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
      } finally {
        setSubmitting(false);
      }
    })();
  };

  return (
    <MainLayout>
      <div className="flex justify-center items-center min-h-screen bg-background px-4">
        <div className="bg-card p-8 rounded-xl shadow-md w-full max-w-md">
          <h2 className="text-2xl font-bold text-text-primary mb-6">Login</h2>
          {banner && (
            <div
              className={`px-4 py-2 rounded mb-4 ${
                banner.type === "error"
                  ? "bg-red-100 text-red-700"
                  : "bg-green-50 text-green-700"
              }`}
            >
              {banner.text}
            </div>
          )}
          <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
            <div>
              <Input
                label="Email"
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
              />
              {errors.email && (
                <p className="text-red-600 text-sm">{errors.email}</p>
              )}
            </div>
            <div>
              <Input
                label="Password"
                type="password"
                name="password"
                value={form.password}
                onChange={handleChange}
              />
              {errors.password && (
                <p className="text-red-600 text-sm">{errors.password}</p>
              )}
            </div>
            <Button
              variant="primary"
              type="submit"
              className="w-full"
              disabled={submitting}
            >
              {submitting ? "Logging in..." : "Login"}
            </Button>
          </form>
          <p className="text-sm text-text-secondary mt-4">
            Don't have an account?{" "}
            <Link to="/signup" className="text-primary hover:underline">
              Sign Up
            </Link>
          </p>
        </div>
      </div>
    </MainLayout>
  );
}
