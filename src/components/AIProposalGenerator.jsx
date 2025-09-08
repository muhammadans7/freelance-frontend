import React, { useState } from "react";
import { FaRobot, FaTimes, FaSpinner, FaCopy, FaCheck } from "react-icons/fa";
import api from "../utils/api";

const AIProposalGenerator = ({ jobDescription, onProposalGenerated }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [generatedProposal, setGeneratedProposal] = useState("");
  const [copied, setCopied] = useState(false);

  const generateProposal = async () => {
    setIsLoading(true);
    try {
      const response = await api.apiFetch("/api/ai/generate-proposal/", {
        method: "POST",
        body: {
          job_description: jobDescription,
        },
      });
      setGeneratedProposal(response.generated_proposal);
    } catch (error) {
      console.error("Error generating proposal:", error);
      console.error("Error status:", error.status);
      console.error("Error details:", error.data || error.message);
      console.error("Job description:", jobDescription);
      // alert("Failed to generate proposal. Please try again.");
    }
    setIsLoading(false);
  };

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(generatedProposal);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      console.error("Failed to copy:", error);
    }
  };

  const useProposal = () => {
    onProposalGenerated(generatedProposal);
    setIsOpen(false);
    setGeneratedProposal("");
  };

  return (
    <>
      {/* Trigger Button */}
      <button
        onClick={() => setIsOpen(true)}
        className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-green-600 to-blue-600 
                   text-white rounded-lg hover:from-green-700 hover:to-blue-700 transition-all 
                   duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
      >
        <FaRobot className="mr-2" />
        AI Generate Proposal
      </button>

      {/* Modal */}
      {isOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            {/* Header */}
            <div className="flex justify-between items-center p-6 border-b border-gray-200">
              <div className="flex items-center">
                <div
                  className="w-12 h-12 bg-gradient-to-r from-green-600 to-blue-600 rounded-xl 
                               flex items-center justify-center mr-4"
                >
                  <FaRobot className="text-white text-xl" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-gray-800">
                    AI Proposal Generator
                  </h2>
                  <p className="text-gray-600">
                    Create personalized proposals with AI assistance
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
              {/* Job Description Preview */}
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-800 mb-3">
                  Job Description:
                </h3>
                <div className="bg-gray-50 rounded-lg p-4 border border-gray-200 max-h-40 overflow-y-auto">
                  <p className="text-gray-700 whitespace-pre-wrap">
                    {jobDescription}
                  </p>
                </div>
              </div>

              {/* Generate Button */}
              <div className="flex justify-center mb-6">
                <button
                  onClick={generateProposal}
                  disabled={isLoading || !jobDescription}
                  className="px-8 py-3 bg-gradient-to-r from-green-600 to-blue-600 text-white 
                             rounded-lg hover:from-green-700 hover:to-blue-700 disabled:opacity-50 
                             disabled:cursor-not-allowed transition-all duration-300 transform 
                             hover:scale-105 shadow-lg hover:shadow-xl flex items-center"
                >
                  {isLoading ? (
                    <>
                      <FaSpinner className="animate-spin mr-2" />
                      Generating Proposal...
                    </>
                  ) : (
                    <>
                      <FaRobot className="mr-2" />
                      Generate Personalized Proposal
                    </>
                  )}
                </button>
              </div>

              {/* Generated Proposal */}
              {generatedProposal && (
                <div className="bg-gradient-to-br from-green-50 to-blue-50 rounded-xl p-6 border-2 border-green-100">
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="text-lg font-semibold text-gray-800">
                      Generated Proposal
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
                        onClick={useProposal}
                        className="px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white 
                                   rounded-lg hover:from-purple-700 hover:to-pink-700 transition-all"
                      >
                        Use This Proposal
                      </button>
                    </div>
                  </div>
                  <div className="bg-white rounded-lg p-4 border border-gray-200">
                    <pre className="whitespace-pre-wrap text-gray-700 font-medium leading-relaxed">
                      {generatedProposal}
                    </pre>
                  </div>
                </div>
              )}

              {/* AI Tips */}
              <div className="mt-6 bg-blue-50 rounded-lg p-4 border-l-4 border-blue-400">
                <h4 className="font-semibold text-blue-800 mb-2">
                  💡 AI Proposal Tips:
                </h4>
                <ul className="text-blue-700 text-sm space-y-1">
                  <li>
                    • The AI uses your profile information to personalize the
                    proposal
                  </li>
                  <li>
                    • Review and customize the generated proposal before
                    submitting
                  </li>
                  <li>
                    • Add specific examples of your relevant work for better
                    results
                  </li>
                  <li>
                    • Adjust the tone and style to match your communication
                    preference
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default AIProposalGenerator;
