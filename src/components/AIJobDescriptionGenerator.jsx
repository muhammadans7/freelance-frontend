import React, { useState } from "react";
import { FaWand, FaTimes, FaSpinner, FaCopy, FaCheck } from "react-icons/fa";
import api from "../utils/api";

const AIJobDescriptionGenerator = ({
  onDescriptionGenerated,
  initialData = {},
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [generatedDescription, setGeneratedDescription] = useState("");
  const [copied, setCopied] = useState(false);
  const [formData, setFormData] = useState({
    title: initialData.title || "",
    skills: initialData.skills || "",
    budget_range: initialData.budget_range || "",
    description_brief: initialData.description_brief || "",
  });

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const generateDescription = async () => {
    setIsLoading(true);
    try {
      const response = await api.post(
        "/ai/generate-job-description/",
        formData
      );
      setGeneratedDescription(response.data.generated_description);
    } catch (error) {
      console.error("Error generating description:", error);
      alert("Failed to generate description. Please try again.");
    }
    setIsLoading(false);
  };

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(generatedDescription);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      console.error("Failed to copy:", error);
    }
  };

  const useDescription = () => {
    onDescriptionGenerated(generatedDescription);
    setIsOpen(false);
    setGeneratedDescription("");
  };

  return (
    <>
      {/* Trigger Button */}
      <button
        onClick={() => setIsOpen(true)}
        className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 
                   text-white rounded-lg hover:from-purple-700 hover:to-pink-700 transition-all 
                   duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
      >
        <FaWand className="mr-2" />
        AI Generate Description
      </button>

      {/* Modal */}
      {isOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            {/* Header */}
            <div className="flex justify-between items-center p-6 border-b border-gray-200">
              <div className="flex items-center">
                <div
                  className="w-12 h-12 bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl 
                               flex items-center justify-center mr-4"
                >
                  <FaWand className="text-white text-xl" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-gray-800">
                    AI Job Description Generator
                  </h2>
                  <p className="text-gray-600">
                    Create compelling job descriptions with AI assistance
                  </p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="w-10 h-10 rounded-full bg-gray-100 hover:bg-gray-200 
                           flex items-center justify-center transition-colors"
              >
                <FaTimes className="text-gray-600" />
              </button>
            </div>

            <div className="p-6">
              {/* Input Form */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Job Title *
                  </label>
                  <input
                    type="text"
                    name="title"
                    value={formData.title}
                    onChange={handleInputChange}
                    placeholder="e.g., Senior React Developer"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 
                               focus:ring-purple-500 focus:border-transparent transition-all"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Budget Range
                  </label>
                  <input
                    type="text"
                    name="budget_range"
                    value={formData.budget_range}
                    onChange={handleInputChange}
                    placeholder="e.g., $50-100/hour or $5000-10000"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 
                               focus:ring-purple-500 focus:border-transparent transition-all"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Required Skills *
                  </label>
                  <input
                    type="text"
                    name="skills"
                    value={formData.skills}
                    onChange={handleInputChange}
                    placeholder="e.g., React, Node.js, MongoDB, REST APIs"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 
                               focus:ring-purple-500 focus:border-transparent transition-all"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Brief Description *
                  </label>
                  <textarea
                    name="description_brief"
                    value={formData.description_brief}
                    onChange={handleInputChange}
                    rows="4"
                    placeholder="Provide a brief overview of what you need..."
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 
                               focus:ring-purple-500 focus:border-transparent transition-all resize-none"
                  />
                </div>
              </div>

              {/* Generate Button */}
              <div className="flex justify-center mb-6">
                <button
                  onClick={generateDescription}
                  disabled={
                    isLoading ||
                    !formData.title ||
                    !formData.skills ||
                    !formData.description_brief
                  }
                  className="px-8 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white 
                             rounded-lg hover:from-purple-700 hover:to-pink-700 disabled:opacity-50 
                             disabled:cursor-not-allowed transition-all duration-300 transform 
                             hover:scale-105 shadow-lg hover:shadow-xl flex items-center"
                >
                  {isLoading ? (
                    <>
                      <FaSpinner className="animate-spin mr-2" />
                      Generating...
                    </>
                  ) : (
                    <>
                      <FaWand className="mr-2" />
                      Generate Description
                    </>
                  )}
                </button>
              </div>

              {/* Generated Description */}
              {generatedDescription && (
                <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl p-6 border-2 border-purple-100">
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="text-lg font-semibold text-gray-800">
                      Generated Job Description
                    </h3>
                    <div className="flex space-x-2">
                      <button
                        onClick={copyToClipboard}
                        className="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 
                                   transition-colors flex items-center"
                      >
                        {copied ? (
                          <FaCheck className="mr-2" />
                        ) : (
                          <FaCopy className="mr-2" />
                        )}
                        {copied ? "Copied!" : "Copy"}
                      </button>
                      <button
                        onClick={useDescription}
                        className="px-4 py-2 bg-gradient-to-r from-green-600 to-blue-600 text-white 
                                   rounded-lg hover:from-green-700 hover:to-blue-700 transition-all"
                      >
                        Use This Description
                      </button>
                    </div>
                  </div>
                  <div className="bg-white rounded-lg p-4 border border-gray-200">
                    <pre className="whitespace-pre-wrap text-gray-700 font-medium leading-relaxed">
                      {generatedDescription}
                    </pre>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default AIJobDescriptionGenerator;
