import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import Input from "../../components/ui/Input";
import Button from "../../components/ui/Button";
import MainLayout from "../../components/layout/MainLayout";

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
    } else if (name === "password" && value.length < 6) {
      error = "Password must be at least 6 characters";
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
      navigate("/"); 
    }
  };

  return (
    <MainLayout>
      <div className="flex justify-center items-center min-h-screen bg-gray-50">
        <form
          onSubmit={handleSubmit}
          className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md space-y-4"
        >
          <h1 className="text-2xl font-bold text-primary text-center">Sign Up</h1>

          <Input
            label="Username"
            name="username"
            value={form.username}
            onChange={handleChange}
        
          />
          {errors.username && <p className="text-red-500 text-sm">{errors.username}</p>}

          <Input
            label="Email"
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
      
          />
          {errors.email && <p className="text-red-500 text-sm">{errors.email}</p>}

          <Input
            label="Password"
            type="password"
            name="password"
            value={form.password}
            onChange={handleChange}
        
          />
          {errors.password && <p className="text-red-500 text-sm">{errors.password}</p>}

          <Input
            label="Role"
            name="role"
            value={form.role}
            onChange={handleChange}
        
          />
          {errors.role && <p className="text-red-500 text-sm">{errors.role}</p>}

          <Button variant="primary" type="submit" className="w-full">Sign Up</Button>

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
