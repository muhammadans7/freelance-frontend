import React, { useState } from "react";
import { FaMagic, FaTimes, FaSpinner } from "react-icons/fa";
import api from "../utils/api";

const AIJobDescriptionGenerator = ({ onDescriptionGenerated }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    skills: "",
    brief_description: "",
  });

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const generateDescription = async () => {
    if (!formData.skills.trim() || !formData.brief_description.trim()) {
      alert("Please fill in both skills and brief description.");
      return;
    }

    setIsLoading(true);
    try {
      const response = await api.apiFetch("/api/ai/generate-job-description/", {
        method: "POST",
        body: {
          skills: formData.skills,
          description_brief: formData.brief_description,
        },
      });

   
      onDescriptionGenerated(response.generated_description);
      setIsOpen(false);
     
      setFormData({ skills: "", brief_description: "" });
    } catch (error) {
      console.error("Error generating description:", error);
      alert(
        "Failed to generate description. Please make sure you're logged in and try again."
      );
    }
    setIsLoading(false);
  };

  return (
    <div className="mb-4">
      {/* AI Generate Button */}
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 
                   text-white rounded-lg hover:from-purple-700 hover:to-pink-700 transition-all 
                   duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
      >
        <FaMagic className="mr-2" />
        AI Generate Description
      </button>

      {/* Modal */}
      {isOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-hidden">
            {/* Header */}
            <div className="bg-gradient-to-r from-purple-600 to-pink-600 p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-white bg-opacity-20 rounded-lg flex items-center justify-center mr-3">
                    <FaMagic className="text-white text-lg" />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-white">
                      AI Job Description Generator
                    </h2>
                    <p className="text-purple-100 text-sm">
                      Let AI create a professional job description for you
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setIsOpen(false)}
                  className="text-white hover:text-gray-200 transition-colors"
                >
                  <FaTimes className="text-xl" />
                </button>
              </div>
            </div>

            {/* Content */}
            <div className="p-6 space-y-4">
              {/* Skills Input */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Skills Required *
                </label>
                <input
                  type="text"
                  name="skills"
                  value={formData.skills}
                  onChange={handleInputChange}
                  placeholder="e.g., React, Node.js, Python, JavaScript..."
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 
                           focus:ring-purple-500 focus:border-transparent transition-all"
                />
              </div>

              {/* Brief Description Input */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Brief Description *
                </label>
                <textarea
                  name="brief_description"
                  value={formData.brief_description}
                  onChange={handleInputChange}
                  placeholder="Briefly describe what you want to build or accomplish..."
                  rows="4"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 
                           focus:ring-purple-500 focus:border-transparent transition-all resize-none"
                />
              </div>

              {/* Generate Button */}
              <div className="flex justify-end space-x-3 pt-4">
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="px-6 py-2 text-gray-600 hover:text-gray-800 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={generateDescription}
                  disabled={isLoading}
                  className="px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white 
                           rounded-lg hover:from-purple-700 hover:to-pink-700 transition-all 
                           duration-300 transform hover:scale-105 disabled:opacity-50 
                           disabled:cursor-not-allowed disabled:transform-none flex items-center"
                >
                  {isLoading ? (
                    <>
                      <FaSpinner className="animate-spin mr-2" />
                      Generating...
                    </>
                  ) : (
                    <>
                      <FaMagic className="mr-2" />
                      Generate Description
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AIJobDescriptionGenerator;
