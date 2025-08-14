import { useState } from "react"
import MainLayout from "../components/layout/MainLayout";

export default function Profile() {
  const [profileExists, setProfileExists] = useState(false)
  const [formData, setFormData] = useState({
    full_name: "",
    bio: "",
    hourly_rate: ""
  })

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleCreateProfile = () => {
    setProfileExists(true)
  }


  return (
    <MainLayout>
      <div className="max-w-3xl mx-auto py-10 px-4">
        {profileExists ? (
          <div className="bg-white shadow-md rounded-lg p-6 border border-green-200">
            <h2 className="text-2xl font-semibold text-green-700 mb-4">{formData.full_name}</h2>
            <p className="text-gray-700 mb-2">
              <span className="font-medium">Username:</span> username_placeholder
            </p>
            <p className="text-gray-700 mb-2">
              <span className="font-medium">Email:</span> email_placeholder
            </p>
            <p className="text-gray-700 mb-2">
              <span className="font-medium">Role:</span> role_placeholder
            </p>
            <p className="text-gray-700 mb-2">
              <span className="font-medium">Bio:</span> {formData.bio || "N/A"}
            </p>
            <p className="text-gray-700">
              <span className="font-medium">Hourly Rate:</span> {formData.hourly_rate || "N/A"}
            </p>
          </div>
        ) : (
          <div className="bg-white shadow-md rounded-lg p-6 border border-green-200">
            <h2 className="text-2xl font-semibold text-green-700 mb-4">Create Your Profile</h2>
            <div className="space-y-4">
              <input
                type="text"
                name="full_name"
                placeholder="Full Name"
                value={formData.full_name}
                onChange={handleChange}
                className="w-full p-3 border border-green-300 rounded focus:outline-none focus:ring-2 focus:ring-green-400"
              />
              <input
                name="bio"
                placeholder="Bio"
                value={formData.bio}
                onChange={handleChange}
                rows={4}
                className="w-full p-3 border border-green-300 rounded focus:outline-none focus:ring-2 focus:ring-green-400"
              />
              <input
                type="number"
                name="hourly_rate"
                placeholder="Hourly Rate"
                value={formData.hourly_rate}
                onChange={handleChange}
                className="w-full p-3 border border-green-300 rounded focus:outline-none focus:ring-2 focus:ring-green-400"
              />
              <button
                onClick={handleCreateProfile}
                className="bg-green-600 text-white px-6 py-3 rounded hover:bg-green-700 transition"
              >
                Save Profile
              </button>
            </div>
          </div>
        )}
      </div>
    </MainLayout>    
  );
}