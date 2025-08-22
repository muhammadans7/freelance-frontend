import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import Input from "../../components/ui/Input";
import Button from "../../components/ui/Button";
import MainLayout from "../../components/layout/MainLayout";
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
    <MainLayout>
      <div className="flex justify-center items-center min-h-screen bg-gray-50">
        <form
          onSubmit={handleSubmit}
          className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md space-y-4"
        >
          <h1 className="text-2xl font-bold text-primary text-center">
            Sign Up
          </h1>

          {banner && (
            <div
              className={`px-4 py-3 rounded ${
                banner.type === "success"
                  ? "bg-green-50 border border-green-200 text-green-800"
                  : "bg-red-50 border border-red-200 text-red-800"
              }`}
            >
              {banner.text}
            </div>
          )}

          <Input
            label="Username"
            name="username"
            value={form.username}
            onChange={handleChange}
          />
          {errors.username && (
            <p className="text-red-500 text-sm">{errors.username}</p>
          )}

          <Input
            label="Email"
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
          />
          {errors.email && (
            <p className="text-red-500 text-sm">{errors.email}</p>
          )}

          <Input
            label="Password"
            type="password"
            name="password"
            value={form.password}
            onChange={handleChange}
          />
          {errors.password && (
            <p className="text-red-500 text-sm">{errors.password}</p>
          )}

          <div className="flex flex-col gap-1">
            <label className="text-sm font-medium text-text-primary">
              Role
            </label>
            <select
              name="role"
              value={form.role}
              onChange={handleChange}
              className={`border rounded-lg px-3 py-2 focus:outline-none ${
                errors.role
                  ? "border-red-500"
                  : "border-gray-300 focus:border-primary"
              }`}
            >
              <option value="">Select a role</option>
              <option value="user">User</option>
              <option value="freelancer">Freelancer</option>
              <option value="client">Client</option>
            </select>
          </div>
          {errors.role && <p className="text-red-500 text-sm">{errors.role}</p>}

          <Button
            variant="primary"
            type="submit"
            className="w-full"
            disabled={submitting}
          >
            {submitting ? "Signing up..." : "Sign Up"}
          </Button>

          <p className="text-sm text-center text-gray-600">
            Already have an account?{" "}
            <Link to="/login" className="text-primary hover:underline">
              Login
            </Link>
          </p>
        </form>
      </div>
    </MainLayout>
  );
}
