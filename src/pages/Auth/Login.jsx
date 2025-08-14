import { useState } from "react";
import Input from "../../components/ui/Input";
import Button from "../../components/ui/Button"
import MainLayout from "../../components/layout/MainLayout";
import { Link } from "react-router-dom";

export default function Login() {
  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState({});
  const [globalError, setGlobalError] = useState("");

  const validate = (field, value) => {
    let msg = "";
    if (field === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) msg = "Invalid email address";
    if (field === "password" && value.length < 6) msg = "Password must be at least 6 characters";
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
      setGlobalError("Please fix the errors above");
      return;
    }
    setGlobalError("");
  };

  return (
    <MainLayout>
      <div className="flex justify-center items-center min-h-screen bg-background px-4">
        <div className="bg-card p-8 rounded-xl shadow-md w-full max-w-md">
          <h2 className="text-2xl font-bold text-text-primary mb-6">Login</h2>
          {globalError && (
            <div className="bg-red-100 text-red-700 px-4 py-2 rounded mb-4">
              {globalError}
            </div>
          )}
          <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
            <div>
              <Input label="Email" type="email" name="email" value={form.email} onChange={handleChange} />
              {errors.email && <p className="text-red-600 text-sm">{errors.email}</p>}
            </div>
            <div>
              <Input label="Password" type="password" name="password" value={form.password} onChange={handleChange} />
              {errors.password && <p className="text-red-600 text-sm">{errors.password}</p>}
            </div>
            <Button variant="primary" type="submit" className="w-full">Login</Button>
          </form>
          <p className="text-sm text-text-secondary mt-4">
            Don't have an account? <Link to="/signup" className="text-primary hover:underline">Sign Up</Link>
          </p>
        </div>
      </div>
    </MainLayout>
  );
}
