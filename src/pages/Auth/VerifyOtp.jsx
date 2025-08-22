import { useState, useEffect } from "react";
import { useNavigate, useSearchParams, Link } from "react-router-dom";
import MainLayout from "../../components/layout/MainLayout";
import Input from "../../components/ui/Input";
import Button from "../../components/ui/Button";
import api from "../../utils/api";

export default function VerifyOtp() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [form, setForm] = useState({ email: "", otp: "" });
  const [banner, setBanner] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const email = searchParams.get("email");
    if (email) setForm((f) => ({ ...f, email }));
  }, [searchParams]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setBanner(null);
    setSubmitting(true);
    try {
      const res = await api.apiFetch("/api/verify-otp/", {
        method: "POST",
        body: form,
      });
      setBanner({ type: "success", text: res.message || "OTP verified" });
      navigate("/login");
    } catch (err) {
      if (err?.data?.message) {
        setBanner({ type: "error", text: err.data.message });
      } else {
        setBanner({
          type: "error",
          text: err.message || "Verification failed",
        });
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <MainLayout>
      <div className="flex justify-center items-center min-h-screen bg-gray-50">
        <form
          onSubmit={handleSubmit}
          className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md space-y-4"
        >
          <h1 className="text-2xl font-bold text-primary text-center">
            Verify OTP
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
            label="Email"
            name="email"
            value={form.email}
            onChange={handleChange}
          />
          <Input
            label="OTP"
            name="otp"
            value={form.otp}
            onChange={handleChange}
          />

          <Button type="submit" variant="primary" disabled={submitting}>
            {submitting ? "Verifying..." : "Verify OTP"}
          </Button>

          <p className="text-sm text-center text-gray-600">
            Need a new code?{" "}
            <Link to="/" className="text-primary hover:underline">
              Resend
            </Link>
          </p>
        </form>
      </div>
    </MainLayout>
  );
}
