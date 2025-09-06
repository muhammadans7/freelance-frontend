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
    niche: "",
    skills: [],
    experience_level: "",
    years_of_experience: "",
    languages: [],
    preferred_project_types: [],
    minimum_project_budget: "",
    response_time: "",
  });
  const [banner, setBanner] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [editing, setEditing] = useState(false);
  const [userRole, setUserRole] = useState(null);

  // Controlled input states for array fields
  const [skillInput, setSkillInput] = useState("");
  const [languageInput, setLanguageInput] = useState("");
  const [projectTypeInput, setProjectTypeInput] = useState("");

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
          } catch (_e) {}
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
        niche: profile.niche || "",
        skills: profile.skills || [],
        experience_level: profile.experience_level || "",
        years_of_experience: profile.years_of_experience || "",
        languages: profile.languages || [],
        preferred_project_types: profile.preferred_project_types || [],
        minimum_project_budget: profile.minimum_project_budget || "",
        response_time: profile.response_time || "",
      });
      setUserRole(profile.user?.role || null);
    }
  }, [profile]);

  const handleChange = (e) =>
    setFormData((s) => ({ ...s, [e.target.name]: e.target.value }));

  const handleArrayChange = (fieldName, value) => {
    setFormData((s) => ({ ...s, [fieldName]: value }));
  };

  const addArrayItem = (field, input, setInput) => {
    if (input.trim() && !formData[field].includes(input.trim())) {
      setFormData((prev) => ({
        ...prev,
        [field]: [...prev[field], input.trim()],
      }));
      setInput(""); // Clear the input after adding
    }
  };

  const removeArrayItem = (fieldName, index) => {
    setFormData((s) => ({
      ...s,
      [fieldName]: s[fieldName].filter((_, i) => i !== index),
    }));
  };

  const handleCreateProfile = async () => {
    setBanner(null);
    const {
      full_name,
      bio,
      hourly_rate,
      niche,
      skills,
      experience_level,
      years_of_experience,
      languages,
      preferred_project_types,
      minimum_project_budget,
      response_time,
    } = formData;
    if (!full_name || full_name.trim().length === 0) {
      setBanner({ type: "error", text: "Full name is required" });
      return;
    }
    setSubmitting(true);
    try {
      const payload = {
        full_name: full_name.trim(),
        bio: bio || null,
      };

      if (userRole && userRole.toLowerCase() === "freelancer") {
        payload.hourly_rate = hourly_rate || null;
        payload.niche = niche || null;
        payload.skills = skills;
        payload.experience_level = experience_level || null;
        payload.years_of_experience = years_of_experience
          ? parseInt(years_of_experience)
          : null;
        payload.languages = languages;
        payload.preferred_project_types = preferred_project_types;
        payload.minimum_project_budget = minimum_project_budget
          ? parseFloat(minimum_project_budget)
          : null;
        payload.response_time = response_time || null;
      }

      await api.apiFetch("/api/profile/", {
        method: "POST",
        body: payload,
      });
      const res = await api.apiFetch("/api/my-profile/", { method: "GET" });
      setProfile(res);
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
    setBanner(null);
    if (profile) {
      setFormData({
        full_name: profile.full_name || "",
        bio: profile.bio || "",
        hourly_rate: profile.hourly_rate || "",
        niche: profile.niche || "",
        skills: profile.skills || [],
        experience_level: profile.experience_level || "",
        years_of_experience: profile.years_of_experience || "",
        languages: profile.languages || [],
        preferred_project_types: profile.preferred_project_types || [],
        minimum_project_budget: profile.minimum_project_budget || "",
        response_time: profile.response_time || "",
      });
    }
    // Reset input states
    setSkillInput("");
    setLanguageInput("");
    setProjectTypeInput("");
  };

  const handleUpdateProfile = async () => {
    setBanner(null);
    const {
      full_name,
      bio,
      hourly_rate,
      niche,
      skills,
      experience_level,
      years_of_experience,
      languages,
      preferred_project_types,
      minimum_project_budget,
      response_time,
    } = formData;
    if (!full_name || full_name.trim().length === 0) {
      setBanner({ type: "error", text: "Full name is required" });
      return;
    }
    setSubmitting(true);
    try {
      const payload = {
        full_name: full_name.trim(),
        bio: bio || null,
      };

      if (userRole && userRole.toLowerCase() === "freelancer") {
        payload.hourly_rate = hourly_rate || null;
        payload.niche = niche || null;
        payload.skills = skills;
        payload.experience_level = experience_level || null;
        payload.years_of_experience = years_of_experience
          ? parseInt(years_of_experience)
          : null;
        payload.languages = languages;
        payload.preferred_project_types = preferred_project_types;
        payload.minimum_project_budget = minimum_project_budget
          ? parseFloat(minimum_project_budget)
          : null;
        payload.response_time = response_time || null;
      }

      await api.apiFetch(`/api/profile/${profile.id}/`, {
        method: "PATCH",
        body: payload,
      });
      const res = await api.apiFetch("/api/my-profile/", { method: "GET" });
      setProfile(res);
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
                {userRole && userRole.toLowerCase() === "freelancer" && (
                  <>
                    <p className="text-gray-700 mb-2">
                      <span className="font-medium">Hourly Rate:</span> $
                      {profile.hourly_rate || "N/A"}
                    </p>
                    <p className="text-gray-700 mb-2">
                      <span className="font-medium">Niche:</span>{" "}
                      {profile.niche || "N/A"}
                    </p>
                    <p className="text-gray-700 mb-2">
                      <span className="font-medium">Experience Level:</span>{" "}
                      {profile.experience_level
                        ? profile.experience_level.charAt(0).toUpperCase() +
                          profile.experience_level.slice(1)
                        : "N/A"}
                    </p>
                    <p className="text-gray-700 mb-2">
                      <span className="font-medium">Years of Experience:</span>{" "}
                      {profile.years_of_experience || "N/A"}
                    </p>
                    <p className="text-gray-700 mb-2">
                      <span className="font-medium">Skills:</span>{" "}
                      {profile.skills && profile.skills.length > 0
                        ? profile.skills.join(", ")
                        : "N/A"}
                    </p>
                    <p className="text-gray-700 mb-2">
                      <span className="font-medium">Languages:</span>{" "}
                      {profile.languages && profile.languages.length > 0
                        ? profile.languages.join(", ")
                        : "N/A"}
                    </p>
                    <p className="text-gray-700 mb-2">
                      <span className="font-medium">
                        Preferred Project Types:
                      </span>{" "}
                      {profile.preferred_project_types &&
                      profile.preferred_project_types.length > 0
                        ? profile.preferred_project_types.join(", ")
                        : "N/A"}
                    </p>
                    <p className="text-gray-700 mb-2">
                      <span className="font-medium">
                        Minimum Project Budget:
                      </span>{" "}
                      ${profile.minimum_project_budget || "N/A"}
                    </p>
                    <p className="text-gray-700 mb-2">
                      <span className="font-medium">Response Time:</span>{" "}
                      {profile.response_time
                        ? profile.response_time
                            .replace("_", " ")
                            .replace(/\b\w/g, (l) => l.toUpperCase())
                        : "N/A"}
                    </p>
                  </>
                )}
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
                  <>
                    <input
                      type="number"
                      name="hourly_rate"
                      placeholder="Hourly Rate"
                      value={formData.hourly_rate}
                      onChange={handleChange}
                      className="w-full p-3 border border-green-300 rounded focus:outline-none focus:ring-2 focus:ring-green-400"
                    />

                    <input
                      name="niche"
                      placeholder="Your Niche/Specialization (e.g., Web Development)"
                      value={formData.niche}
                      onChange={handleChange}
                      className="w-full p-3 border border-green-300 rounded focus:outline-none focus:ring-2 focus:ring-green-400"
                    />

                    <select
                      name="experience_level"
                      value={formData.experience_level}
                      onChange={handleChange}
                      className="w-full p-3 border border-green-300 rounded focus:outline-none focus:ring-2 focus:ring-green-400"
                    >
                      <option value="">Select Experience Level</option>
                      <option value="beginner">Beginner</option>
                      <option value="intermediate">Intermediate</option>
                      <option value="expert">Expert</option>
                    </select>

                    <input
                      type="number"
                      name="years_of_experience"
                      placeholder="Years of Experience"
                      value={formData.years_of_experience}
                      onChange={handleChange}
                      min="0"
                      className="w-full p-3 border border-green-300 rounded focus:outline-none focus:ring-2 focus:ring-green-400"
                    />

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Skills
                      </label>
                      <div className="flex gap-2 mb-2">
                        <input
                          value={skillInput}
                          onChange={(e) => setSkillInput(e.target.value)}
                          placeholder="Add a skill (e.g., React, Python)"
                          className="flex-1 p-3 border border-green-300 rounded focus:outline-none focus:ring-2 focus:ring-green-400"
                        />
                        <button
                          type="button"
                          onClick={() =>
                            addArrayItem("skills", skillInput, setSkillInput)
                          }
                          className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600 transition-colors"
                        >
                          Add
                        </button>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {formData.skills.map((skill, index) => (
                          <span
                            key={index}
                            className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm flex items-center"
                          >
                            {skill}
                            <button
                              type="button"
                              onClick={() => removeArrayItem("skills", index)}
                              className="ml-2 text-green-600 hover:text-green-800"
                            >
                              ×
                            </button>
                          </span>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Languages
                      </label>
                      <div className="flex gap-2 mb-2">
                        <input
                          value={languageInput}
                          onChange={(e) => setLanguageInput(e.target.value)}
                          placeholder="Add a language (e.g., English, Spanish)"
                          className="flex-1 p-3 border border-green-300 rounded focus:outline-none focus:ring-2 focus:ring-green-400"
                        />
                        <button
                          type="button"
                          onClick={() =>
                            addArrayItem(
                              "languages",
                              languageInput,
                              setLanguageInput
                            )
                          }
                          className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors"
                        >
                          Add
                        </button>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {formData.languages.map((language, index) => (
                          <span
                            key={index}
                            className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm flex items-center"
                          >
                            {language}
                            <button
                              type="button"
                              onClick={() =>
                                removeArrayItem("languages", index)
                              }
                              className="ml-2 text-blue-600 hover:text-blue-800"
                            >
                              ×
                            </button>
                          </span>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Preferred Project Types
                      </label>
                      <div className="flex gap-2 mb-2">
                        <input
                          value={projectTypeInput}
                          onChange={(e) => setProjectTypeInput(e.target.value)}
                          placeholder="Add project type (e.g., Short-term, Long-term)"
                          className="flex-1 p-3 border border-green-300 rounded focus:outline-none focus:ring-2 focus:ring-green-400"
                        />
                        <button
                          type="button"
                          onClick={() =>
                            addArrayItem(
                              "preferred_project_types",
                              projectTypeInput,
                              setProjectTypeInput
                            )
                          }
                          className="px-4 py-2 bg-purple-500 text-white rounded hover:bg-purple-600 transition-colors"
                        >
                          Add
                        </button>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {formData.preferred_project_types.map((type, index) => (
                          <span
                            key={index}
                            className="bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-sm flex items-center"
                          >
                            {type}
                            <button
                              type="button"
                              onClick={() =>
                                removeArrayItem(
                                  "preferred_project_types",
                                  index
                                )
                              }
                              className="ml-2 text-purple-600 hover:text-purple-800"
                            >
                              ×
                            </button>
                          </span>
                        ))}
                      </div>
                    </div>

                    <input
                      type="number"
                      name="minimum_project_budget"
                      placeholder="Minimum Project Budget ($)"
                      value={formData.minimum_project_budget}
                      onChange={handleChange}
                      min="0"
                      step="0.01"
                      className="w-full p-3 border border-green-300 rounded focus:outline-none focus:ring-2 focus:ring-green-400"
                    />

                    <select
                      name="response_time"
                      value={formData.response_time}
                      onChange={handleChange}
                      className="w-full p-3 border border-green-300 rounded focus:outline-none focus:ring-2 focus:ring-green-400"
                    >
                      <option value="">Select Response Time</option>
                      <option value="within_hour">Within an hour</option>
                      <option value="within_few_hours">
                        Within a few hours
                      </option>
                      <option value="within_day">Within a day</option>
                      <option value="within_few_days">Within a few days</option>
                    </select>
                  </>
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
                <>
                  <input
                    type="number"
                    name="hourly_rate"
                    placeholder="Hourly Rate"
                    value={formData.hourly_rate}
                    onChange={handleChange}
                    className="w-full p-3 border border-green-300 rounded focus:outline-none focus:ring-2 focus:ring-green-400"
                  />

                  <input
                    name="niche"
                    placeholder="Your Niche/Specialization (e.g., Web Development)"
                    value={formData.niche}
                    onChange={handleChange}
                    className="w-full p-3 border border-green-300 rounded focus:outline-none focus:ring-2 focus:ring-green-400"
                  />

                  <select
                    name="experience_level"
                    value={formData.experience_level}
                    onChange={handleChange}
                    className="w-full p-3 border border-green-300 rounded focus:outline-none focus:ring-2 focus:ring-green-400"
                  >
                    <option value="">Select Experience Level</option>
                    <option value="beginner">Beginner</option>
                    <option value="intermediate">Intermediate</option>
                    <option value="expert">Expert</option>
                  </select>

                  <input
                    type="number"
                    name="years_of_experience"
                    placeholder="Years of Experience"
                    value={formData.years_of_experience}
                    onChange={handleChange}
                    min="0"
                    className="w-full p-3 border border-green-300 rounded focus:outline-none focus:ring-2 focus:ring-green-400"
                  />

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Skills
                    </label>
                    <div className="flex gap-2 mb-2">
                      <input
                        value={skillInput}
                        onChange={(e) => setSkillInput(e.target.value)}
                        placeholder="Add a skill (e.g., React, Python)"
                        className="flex-1 p-3 border border-green-300 rounded focus:outline-none focus:ring-2 focus:ring-green-400"
                      />
                      <button
                        type="button"
                        onClick={() =>
                          addArrayItem("skills", skillInput, setSkillInput)
                        }
                        className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600 transition-colors"
                      >
                        Add
                      </button>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {formData.skills.map((skill, index) => (
                        <span
                          key={index}
                          className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm flex items-center"
                        >
                          {skill}
                          <button
                            type="button"
                            onClick={() => removeArrayItem("skills", index)}
                            className="ml-2 text-green-600 hover:text-green-800"
                          >
                            ×
                          </button>
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Languages
                    </label>
                    <div className="flex gap-2 mb-2">
                      <input
                        value={languageInput}
                        onChange={(e) => setLanguageInput(e.target.value)}
                        placeholder="Add a language (e.g., English, Spanish)"
                        className="flex-1 p-3 border border-green-300 rounded focus:outline-none focus:ring-2 focus:ring-green-400"
                      />
                      <button
                        type="button"
                        onClick={() =>
                          addArrayItem(
                            "languages",
                            languageInput,
                            setLanguageInput
                          )
                        }
                        className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors"
                      >
                        Add
                      </button>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {formData.languages.map((language, index) => (
                        <span
                          key={index}
                          className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm flex items-center"
                        >
                          {language}
                          <button
                            type="button"
                            onClick={() => removeArrayItem("languages", index)}
                            className="ml-2 text-blue-600 hover:text-blue-800"
                          >
                            ×
                          </button>
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Preferred Project Types
                    </label>
                    <div className="flex gap-2 mb-2">
                      <input
                        value={projectTypeInput}
                        onChange={(e) => setProjectTypeInput(e.target.value)}
                        placeholder="Add project type (e.g., Short-term, Long-term)"
                        className="flex-1 p-3 border border-green-300 rounded focus:outline-none focus:ring-2 focus:ring-green-400"
                      />
                      <button
                        type="button"
                        onClick={() =>
                          addArrayItem(
                            "preferred_project_types",
                            projectTypeInput,
                            setProjectTypeInput
                          )
                        }
                        className="px-4 py-2 bg-purple-500 text-white rounded hover:bg-purple-600 transition-colors"
                      >
                        Add
                      </button>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {formData.preferred_project_types.map((type, index) => (
                        <span
                          key={index}
                          className="bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-sm flex items-center"
                        >
                          {type}
                          <button
                            type="button"
                            onClick={() =>
                              removeArrayItem("preferred_project_types", index)
                            }
                            className="ml-2 text-purple-600 hover:text-purple-800"
                          >
                            ×
                          </button>
                        </span>
                      ))}
                    </div>
                  </div>

                  <input
                    type="number"
                    name="minimum_project_budget"
                    placeholder="Minimum Project Budget ($)"
                    value={formData.minimum_project_budget}
                    onChange={handleChange}
                    min="0"
                    step="0.01"
                    className="w-full p-3 border border-green-300 rounded focus:outline-none focus:ring-2 focus:ring-green-400"
                  />

                  <select
                    name="response_time"
                    value={formData.response_time}
                    onChange={handleChange}
                    className="w-full p-3 border border-green-300 rounded focus:outline-none focus:ring-2 focus:ring-green-400"
                  >
                    <option value="">Select Response Time</option>
                    <option value="within_hour">Within an hour</option>
                    <option value="within_few_hours">Within a few hours</option>
                    <option value="within_day">Within a day</option>
                    <option value="within_few_days">Within a few days</option>
                  </select>
                </>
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
