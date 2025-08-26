import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import MainLayout from "../../components/layout/MainLayout";
import { toast } from "react-toastify";
import api from "../../utils/api";

export default function UpdateJob() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    budget: "",
    deadline: "",
    category: "development",
    skills_required: [],
    experience_level: "intermediate",
    project_duration: "medium_term",
    job_type: "fixed_price",
  });
  const [currentSkill, setCurrentSkill] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const categories = [
    { value: "development", label: "Development" },
    { value: "design", label: "Design" },
    { value: "writing", label: "Writing" },
    { value: "marketing", label: "Marketing" },
    { value: "other", label: "Other" },
  ];

  const experienceLevels = [
    { value: "beginner", label: "Beginner" },
    { value: "intermediate", label: "Intermediate" },
    { value: "expert", label: "Expert" },
  ];

  const projectDurations = [
    { value: "short_term", label: "Short-term (less than 1 month)" },
    { value: "medium_term", label: "Medium-term (1-3 months)" },
    { value: "long_term", label: "Long-term (3+ months)" },
  ];

  const jobTypes = [
    { value: "fixed_price", label: "Fixed Price" },
    { value: "hourly", label: "Hourly" },
  ];

  useEffect(() => {
    const fetchJob = async () => {
      try {
        const response = await api.apiFetch(`/api/jobs/${id}/`, {
          method: "GET",
        });
        setFormData({
          title: response.title || "",
          description: response.description || "",
          budget: response.budget || "",
          deadline: response.deadline || "",
          category: response.category || "development",
          skills_required: response.skills_required || [],
          experience_level: response.experience_level || "intermediate",
          project_duration: response.project_duration || "medium_term",
          job_type: response.job_type || "fixed_price",
        });
      } catch (err) {
        setError("Unable to load job data");
      } finally {
        setLoading(false);
      }
    };
    fetchJob();
  }, [id]);

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const addSkill = () => {
    const trimmedSkill = currentSkill.trim();

    if (!trimmedSkill) return;

    if (trimmedSkill.length < 2) {
      setError("Skill must be at least 2 characters long.");
      return;
    }

    if (trimmedSkill.length > 50) {
      setError("Skill must be 50 characters or fewer.");
      return;
    }

    if (formData.skills_required.includes(trimmedSkill)) {
      setError("This skill is already added.");
      return;
    }

    if (formData.skills_required.length >= 20) {
      setError("You can add maximum 20 skills.");
      return;
    }

    setFormData((prev) => ({
      ...prev,
      skills_required: [...prev.skills_required, trimmedSkill],
    }));
    setCurrentSkill("");
    setError("");
  };

  const removeSkill = (skillToRemove) => {
    setFormData((prev) => ({
      ...prev,
      skills_required: prev.skills_required.filter(
        (skill) => skill !== skillToRemove
      ),
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validation
    if (!formData.title.trim()) {
      return setError("Job title is required.");
    }
    if (formData.title.trim().length < 10) {
      return setError("Job title must be at least 10 characters long.");
    }
    if (formData.title.length > 150) {
      return setError("Job title must be 150 characters or fewer.");
    }

    if (!formData.description.trim()) {
      return setError("Project description is required.");
    }
    if (formData.description.length > 1024) {
      return setError("Project description must be 1024 characters or fewer.");
    }

    if (
      !formData.budget ||
      isNaN(formData.budget) ||
      parseFloat(formData.budget) <= 0
    ) {
      return setError("Budget must be a positive number.");
    }
    if (parseFloat(formData.budget) < 5) {
      return setError("Budget must be at least $5.");
    }
    if (parseFloat(formData.budget) > 999999.99) {
      return setError("Budget cannot exceed $999,999.99.");
    }

    if (!formData.deadline) {
      return setError("Project deadline is required.");
    }
    const today = new Date();
    const deadlineDate = new Date(formData.deadline);
    const minDate = new Date();
    minDate.setDate(today.getDate() + 1);
    const maxDate = new Date();
    maxDate.setFullYear(today.getFullYear() + 2);

    if (deadlineDate < minDate) {
      return setError("Deadline must be at least tomorrow.");
    }
    if (deadlineDate > maxDate) {
      return setError("Deadline cannot be more than 2 years from now.");
    }

    if (formData.skills_required.length === 0) {
      return setError("Please add at least one required skill.");
    }

    setError("");

    try {
      const updateData = {
        ...formData,
        budget: parseFloat(formData.budget).toFixed(2),
      };

      await api.apiFetch(`/api/jobs/${id}/`, {
        method: "PUT",
        body: JSON.stringify(updateData),
        headers: {
          "Content-Type": "application/json",
        },
      });

      toast.success("Job updated successfully!");
      navigate("/my-jobs");
    } catch (err) {
      const errorMessage =
        err?.error || err?.message || "Failed to update job. Please try again.";
      toast.error(errorMessage);
    }
  };

  if (loading) {
    return (
      <MainLayout>
        <div className="flex justify-center items-center h-screen">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600"></div>
          <span className="ml-3 text-green-700 text-lg">Loading job...</span>
        </div>
      </MainLayout>
    );
  }

  if (error && !formData.title) {
    return (
      <MainLayout>
        <div className="flex flex-col justify-center items-center h-screen text-center">
          <div className="bg-red-50 border-l-4 border-red-400 p-4 rounded-r-lg mb-4">
            <p className="text-red-700 text-lg">{error}</p>
          </div>
          <button
            onClick={() => navigate("/my-jobs")}
            className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
          >
            Back to My Jobs
          </button>
        </div>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 py-8 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 px-8 py-6">
              <h1 className="text-3xl font-bold text-white">
                Update Job Posting
              </h1>
              <p className="text-blue-100 mt-2">
                Modify your job details to attract the right freelancers
              </p>
            </div>

            <form onSubmit={handleSubmit} className="p-8">
              {error && (
                <div className="mb-6 bg-red-50 border-l-4 border-red-400 p-4 rounded-r-lg">
                  <p className="text-red-700 text-sm">{error}</p>
                </div>
              )}

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="space-y-6">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
                      <span className="w-2 h-2 bg-green-500 rounded-full mr-3"></span>
                      Basic Information
                    </h3>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Job Title
                        </label>
                        <input
                          type="text"
                          value={formData.title}
                          onChange={(e) =>
                            handleInputChange("title", e.target.value)
                          }
                          placeholder="e.g., Build a Modern E-commerce Website"
                          required
                          maxLength={150}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                        />
                        <p
                          className={`text-xs mt-1 ${
                            formData.title.length > 140
                              ? "text-red-500"
                              : "text-gray-500"
                          }`}
                        >
                          {formData.title.length}/150 characters
                        </p>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Category
                        </label>
                        <select
                          value={formData.category}
                          onChange={(e) =>
                            handleInputChange("category", e.target.value)
                          }
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                        >
                          {categories.map((category) => (
                            <option key={category.value} value={category.value}>
                              {category.label}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Project Description
                        </label>
                        <textarea
                          value={formData.description}
                          onChange={(e) =>
                            handleInputChange("description", e.target.value)
                          }
                          placeholder="Describe your project in detail. What are you looking for? What are the key requirements?"
                          rows={4}
                          required
                          maxLength={1024}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                        />
                        <p
                          className={`text-xs mt-1 ${
                            formData.description.length > 950
                              ? "text-red-500"
                              : "text-gray-500"
                          }`}
                        >
                          {formData.description.length}/1024 characters
                        </p>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
                      <span className="w-2 h-2 bg-blue-500 rounded-full mr-3"></span>
                      Skills & Requirements
                    </h3>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Required Skills
                        </label>
                        <div className="flex gap-2 mb-3">
                          <input
                            type="text"
                            value={currentSkill}
                            onChange={(e) => setCurrentSkill(e.target.value)}
                            placeholder="Add a skill (e.g., React, Python, Design)"
                            className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                            onKeyPress={(e) =>
                              e.key === "Enter" &&
                              (e.preventDefault(), addSkill())
                            }
                          />
                          <button
                            type="button"
                            onClick={addSkill}
                            className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                          >
                            Add
                          </button>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {formData.skills_required.map((skill, index) => (
                            <span
                              key={index}
                              className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-green-100 text-green-800"
                            >
                              {skill}
                              <button
                                type="button"
                                onClick={() => removeSkill(skill)}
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
                          Experience Level Required
                        </label>
                        <select
                          value={formData.experience_level}
                          onChange={(e) =>
                            handleInputChange(
                              "experience_level",
                              e.target.value
                            )
                          }
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                        >
                          {experienceLevels.map((level) => (
                            <option key={level.value} value={level.value}>
                              {level.label}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-6">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
                      <span className="w-2 h-2 bg-purple-500 rounded-full mr-3"></span>
                      Project Details
                    </h3>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Project Type
                        </label>
                        <select
                          value={formData.job_type}
                          onChange={(e) =>
                            handleInputChange("job_type", e.target.value)
                          }
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                        >
                          {jobTypes.map((type) => (
                            <option key={type.value} value={type.value}>
                              {type.label}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          {formData.job_type === "hourly"
                            ? "Budget (per hour)"
                            : "Total Budget"}
                        </label>
                        <input
                          type="number"
                          value={formData.budget}
                          onChange={(e) =>
                            handleInputChange("budget", e.target.value)
                          }
                          placeholder={
                            formData.job_type === "hourly" ? "25.00" : "1000.00"
                          }
                          min="0"
                          step="0.01"
                          required
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Expected Duration
                        </label>
                        <select
                          value={formData.project_duration}
                          onChange={(e) =>
                            handleInputChange(
                              "project_duration",
                              e.target.value
                            )
                          }
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                        >
                          {projectDurations.map((duration) => (
                            <option key={duration.value} value={duration.value}>
                              {duration.label}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Project Deadline
                        </label>
                        <input
                          type="date"
                          value={formData.deadline}
                          onChange={(e) =>
                            handleInputChange("deadline", e.target.value)
                          }
                          min={
                            new Date(Date.now() + 24 * 60 * 60 * 1000)
                              .toISOString()
                              .split("T")[0]
                          }
                          max={
                            new Date(Date.now() + 2 * 365 * 24 * 60 * 60 * 1000)
                              .toISOString()
                              .split("T")[0]
                          }
                          required
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="bg-blue-50 rounded-lg p-6">
                    <h4 className="font-medium text-gray-800 mb-3">
                      ✨ Update Tips
                    </h4>
                    <ul className="text-sm text-gray-600 space-y-2">
                      <li>• Review and refine your requirements</li>
                      <li>• Update skills based on current needs</li>
                      <li>• Adjust budget if market rates have changed</li>
                      <li>• Extend deadline if more time is needed</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="mt-8 flex justify-end space-x-4">
                <button
                  type="button"
                  onClick={() => navigate("/my-jobs")}
                  className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-200 shadow-lg hover:shadow-xl"
                >
                  Update Job
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
