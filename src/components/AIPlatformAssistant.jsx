import React, { useState } from "react";
import {
  FaQuestionCircle,
  FaTimes,
  FaSpinner,
  FaUser,
  FaBriefcase,
} from "react-icons/fa";
import api from "../utils/api";

const AIPlatformAssistant = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [question, setQuestion] = useState("");
  const [userType, setUserType] = useState("freelancer");
  const [response, setResponse] = useState("");
  const [chatHistory, setChatHistory] = useState([]);

  const askQuestion = async () => {
    if (!question.trim()) return;

    setIsLoading(true);
    const currentQuestion = question;
    setQuestion("");

    // Add question to chat history
    setChatHistory((prev) => [
      ...prev,
      { type: "question", content: currentQuestion },
    ]);

    try {
      const response = await api.apiFetch("/api/ai/platform-assistant/", {
        method: "POST",
        body: {
          question: currentQuestion,
          user_type: userType,
        },
      });

      // Add response to chat history
      setChatHistory((prev) => [
        ...prev,
        { type: "response", content: response.response },
      ]);
      setResponse(response.response);
    } catch (error) {
      console.error("Error getting assistance:", error);
      setChatHistory((prev) => [
        ...prev,
        {
          type: "error",
          content: "Sorry, I encountered an error. Please try again.",
        },
      ]);
    }
    setIsLoading(false);
  };

  const clearChat = () => {
    setChatHistory([]);
    setResponse("");
    setQuestion("");
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      askQuestion();
    }
  };

  const predefinedQuestions = {
    freelancer: [
      "How do I write a compelling proposal?",
      "What should I include in my profile?",
      "How do I set competitive rates?",
      "Tips for building client relationships",
      "How to handle difficult clients?",
    ],
    client: [
      "How do I write a clear job description?",
      "What should I look for in a freelancer?",
      "How do I evaluate proposals effectively?",
      "Best practices for project management",
      "How to give constructive feedback?",
    ],
  };

  return (
    <>
      {/* Floating Assistant Button */}
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 w-14 h-14 bg-gradient-to-r from-blue-600 to-purple-600 
                   text-white rounded-full shadow-lg hover:shadow-xl transform hover:scale-110 
                   transition-all duration-300 flex items-center justify-center z-40"
      >
        <FaQuestionCircle className="text-xl" />
      </button>

      {/* Modal */}
      {isOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] flex flex-col">
            {/* Header */}
            <div className="flex justify-between items-center p-6 border-b border-gray-200">
              <div className="flex items-center">
                <div
                  className="w-12 h-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl 
                               flex items-center justify-center mr-4"
                >
                  <FaQuestionCircle className="text-white text-xl" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-gray-800">
                    AI Platform Assistant
                  </h2>
                  <p className="text-gray-600">
                    Get help with FreelanceHub features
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

            {/* User Type Selection */}
            <div className="p-4 border-b border-gray-200">
              <div className="flex space-x-4">
                <button
                  onClick={() => setUserType("freelancer")}
                  className={`flex items-center px-4 py-2 rounded-lg transition-all ${
                    userType === "freelancer"
                      ? "bg-blue-600 text-white"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  }`}
                >
                  <FaUser className="mr-2" />
                  I'm a Freelancer
                </button>
                <button
                  onClick={() => setUserType("client")}
                  className={`flex items-center px-4 py-2 rounded-lg transition-all ${
                    userType === "client"
                      ? "bg-blue-600 text-white"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  }`}
                >
                  <FaBriefcase className="mr-2" />
                  I'm a Client
                </button>
              </div>
            </div>

            {/* Chat Area */}
            <div className="flex-1 p-4 overflow-y-auto min-h-0">
              {chatHistory.length === 0 ? (
                <div>
                  <h3 className="font-semibold text-gray-800 mb-4">
                    Popular Questions:
                  </h3>
                  <div className="space-y-2">
                    {predefinedQuestions[userType].map((q, index) => (
                      <button
                        key={index}
                        onClick={() => setQuestion(q)}
                        className="w-full text-left p-3 bg-gray-50 hover:bg-gray-100 
                                   rounded-lg transition-colors text-gray-700"
                      >
                        {q}
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  {chatHistory.map((item, index) => (
                    <div
                      key={index}
                      className={`flex ${
                        item.type === "question"
                          ? "justify-end"
                          : "justify-start"
                      }`}
                    >
                      <div
                        className={`max-w-[80%] p-3 rounded-lg ${
                          item.type === "question"
                            ? "bg-blue-600 text-white"
                            : item.type === "error"
                            ? "bg-red-100 text-red-700 border border-red-300"
                            : "bg-gray-100 text-gray-800"
                        }`}
                      >
                        <p className="whitespace-pre-wrap">{item.content}</p>
                      </div>
                    </div>
                  ))}
                  {isLoading && (
                    <div className="flex justify-start">
                      <div className="bg-gray-100 text-gray-800 p-3 rounded-lg flex items-center">
                        <FaSpinner className="animate-spin mr-2" />
                        Thinking...
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Input Area */}
            <div className="p-4 border-t border-gray-200">
              <div className="flex space-x-2 mb-2">
                <textarea
                  value={question}
                  onChange={(e) => setQuestion(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Ask me anything about FreelanceHub..."
                  className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 
                             focus:ring-blue-500 focus:border-transparent transition-all 
                             resize-none"
                  rows="2"
                />
                <button
                  onClick={askQuestion}
                  disabled={isLoading || !question.trim()}
                  className="px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white 
                             rounded-lg hover:from-blue-700 hover:to-purple-700 disabled:opacity-50 
                             disabled:cursor-not-allowed transition-all flex items-center"
                >
                  {isLoading ? <FaSpinner className="animate-spin" /> : "Ask"}
                </button>
              </div>
              {chatHistory.length > 0 && (
                <button
                  onClick={clearChat}
                  className="text-sm text-gray-500 hover:text-gray-700 transition-colors"
                >
                  Clear conversation
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default AIPlatformAssistant;
