import { useEffect, useState } from "react";
import MainLayout from "../components/layout/MainLayout";
import api from "../utils/api";
import Button from "../components/ui/Button";

export default function Profile() {
  const [loading, setLoading] = useState(true);
  const [profile, setProfile] = useState(null);
  const [formData, setFormData] = useState({
    full_name: "",
    bio: "",
    hourly_rate: "",
  });
  const [banner, setBanner] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [editing, setEditing] = useState(false);
  const [userRole, setUserRole] = useState(null);

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const res = await api.apiFetch("/api/my-profile/", { method: "GET" });
        if (!mounted) return;
        setProfile(res);
        setUserRole(res?.user?.role || null);
      } catch (err) {
        if (err.status === 404) {
          setProfile(null);
          try {
            const me = await api.apiFetch("/api/auth/me/", { method: "GET" });
            setUserRole(me.role || null);
          } catch (_e) {
          }
        } else {
          setBanner({
            type: "error",
            text: err?.data?.message || err.message || "Failed to load profile",
          });
        }
      } finally {
        if (mounted) setLoading(false);
      }
    })();
    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    if (profile) {
      setFormData({
        full_name: profile.full_name || "",
        bio: profile.bio || "",
        hourly_rate: profile.hourly_rate || "",
      });
      setUserRole(profile.user?.role || null);
    }
  }, [profile]);

  const handleChange = (e) =>
    setFormData((s) => ({ ...s, [e.target.name]: e.target.value }));

  const handleCreateProfile = async () => {
    setBanner(null);
    const { full_name, bio, hourly_rate } = formData;
    if (!full_name || full_name.trim().length === 0) {
      setBanner({ type: "error", text: "Full name is required" });
      return;
    }
    setSubmitting(true);
    try {
      await api.apiFetch("/api/profile/", {
        method: "POST",
        body: {
          full_name: full_name.trim(),
          bio: bio || null,
          ...(userRole && userRole.toLowerCase() === "freelancer"
            ? { hourly_rate: hourly_rate || null }
            : {}),
        },
      });
      const res = await api.apiFetch("/api/my-profile/", { method: "GET" });
      setProfile(res);
      setBanner({ type: "success", text: "Profile created" });
    } catch (err) {
      setBanner({
        type: "error",
        text: err?.data?.message || err.message || "Failed to create profile",
      });
    } finally {
      setSubmitting(false);
    }
  };

  const handleStartEdit = () => {
    setEditing(true);
    setBanner(null);
  };

  const handleCancelEdit = () => {
    setEditing(false);
    if (profile) {
      setFormData({
        full_name: profile.full_name || "",
        bio: profile.bio || "",
        hourly_rate: profile.hourly_rate || "",
      });
    }
  };

  const handleUpdateProfile = async () => {
    setBanner(null);
    const { full_name, bio, hourly_rate } = formData;
    if (!full_name || full_name.trim().length === 0) {
      setBanner({ type: "error", text: "Full name is required" });
      return;
    }
    setSubmitting(true);
    try {

      await api.apiFetch(`/api/profile/${profile.id}/`, {
        method: "PATCH",
        body: {
          full_name: full_name.trim(),
          bio: bio || null,
          ...(userRole && userRole.toLowerCase() === "freelancer"
            ? { hourly_rate: hourly_rate || null }
            : {}),
        },
      });
      const res = await api.apiFetch("/api/my-profile/", { method: "GET" });
      setProfile(res);
      setBanner({ type: "success", text: "Profile updated" });
      setEditing(false);
    } catch (err) {
      setBanner({
        type: "error",
        text: err?.data?.message || err.message || "Failed to update profile",
      });
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <MainLayout>
        <div className="max-w-3xl mx-auto py-10 px-4">Loading...</div>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <div className="max-w-3xl mx-auto py-10 px-4">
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

        {profile ? (
          <div className="bg-white shadow-md rounded-lg p-6 border border-green-200">
            {!editing ? (
              <>
                <div className="flex justify-between items-start">
                  <h2 className="text-2xl font-semibold text-green-700 mb-4">
                    {profile.full_name}
                  </h2>
                  <div>
                    <Button
                      variant="secondary"
                      className="mr-2"
                      onClick={handleStartEdit}
                    >
                      Edit
                    </Button>
                  </div>
                </div>
                <p className="text-gray-700 mb-2">
                  <span className="font-medium">Username:</span>{" "}
                  {profile.user?.username}
                </p>
                <p className="text-gray-700 mb-2">
                  <span className="font-medium">Email:</span>{" "}
                  {profile.user?.email}
                </p>
                <p className="text-gray-700 mb-2">
                  <span className="font-medium">Role:</span>{" "}
                  {profile.user?.role}
                </p>
                <p className="text-gray-700 mb-2">
                  <span className="font-medium">Bio:</span>{" "}
                  {profile.bio || "N/A"}
                </p>
                <p className="text-gray-700">
                  <span className="font-medium">Hourly Rate:</span>{" "}
                  {profile.hourly_rate || "N/A"}
                </p>
              </>
            ) : (
              <div className="space-y-4">
                <input
                  name="full_name"
                  placeholder="Full Name"
                  value={formData.full_name}
                  onChange={handleChange}
                  className="w-full p-3 border border-green-300 rounded focus:outline-none focus:ring-2 focus:ring-green-400"
                />
                <textarea
                  name="bio"
                  placeholder="Bio"
                  value={formData.bio}
                  onChange={handleChange}
                  rows={4}
                  className="w-full p-3 border border-green-300 rounded focus:outline-none focus:ring-2 focus:ring-green-400"
                />
                {userRole && userRole.toLowerCase() === "freelancer" && (
                  <input
                    type="number"
                    name="hourly_rate"
                    placeholder="Hourly Rate"
                    value={formData.hourly_rate}
                    onChange={handleChange}
                    className="w-full p-3 border border-green-300 rounded focus:outline-none focus:ring-2 focus:ring-green-400"
                  />
                )}
                <div className="flex items-center space-x-2">
                  <Button
                    variant="primary"
                    className="px-6 py-3"
                    onClick={handleUpdateProfile}
                    disabled={submitting}
                  >
                    {submitting ? "Saving..." : "Save"}
                  </Button>
                  <Button variant="secondary" onClick={handleCancelEdit}>
                    Cancel
                  </Button>
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="bg-white shadow-md rounded-lg p-6 border border-green-200">
            <h2 className="text-2xl font-semibold text-green-700 mb-4">
              Create Your Profile
            </h2>
            <div className="space-y-4">
              <input
                name="full_name"
                placeholder="Full Name"
                value={formData.full_name}
                onChange={handleChange}
                className="w-full p-3 border border-green-300 rounded focus:outline-none focus:ring-2 focus:ring-green-400"
              />
              <textarea
                name="bio"
                placeholder="Bio"
                value={formData.bio}
                onChange={handleChange}
                rows={4}
                className="w-full p-3 border border-green-300 rounded focus:outline-none focus:ring-2 focus:ring-green-400"
              />
              {userRole && userRole.toLowerCase() === "freelancer" && (
                <input
                  type="number"
                  name="hourly_rate"
                  placeholder="Hourly Rate"
                  value={formData.hourly_rate}
                  onChange={handleChange}
                  className="w-full p-3 border border-green-300 rounded focus:outline-none focus:ring-2 focus:ring-green-400"
                />
              )}
              <Button
                variant="primary"
                className="px-6 py-3"
                onClick={handleCreateProfile}
                disabled={submitting}
              >
                {submitting ? "Saving..." : "Save Profile"}
              </Button>
            </div>
          </div>
        )}
      </div>
    </MainLayout>
  );
}
