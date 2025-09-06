import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import MainLayout from "../../components/layout/MainLayout";
import api from "../../utils/api";

function ProposalDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [proposal, setProposal] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const getStatusBadge = (status) => {
    switch (status) {
      case "accepted":
        return "bg-gradient-to-r from-emerald-100 to-green-100 text-emerald-800 border border-emerald-200 shadow-sm";
      case "rejected":
        return "bg-gradient-to-r from-rose-100 to-red-100 text-rose-800 border border-rose-200 shadow-sm";
      case "pending":
        return "bg-gradient-to-r from-amber-100 to-yellow-100 text-amber-800 border border-amber-200 shadow-sm";
      default:
        return "bg-gradient-to-r from-slate-100 to-gray-100 text-slate-800 border border-slate-200 shadow-sm";
    }
  };

  useEffect(() => {
    const fetchProposalDetail = async () => {
      try {
        setLoading(true);
        const response = await api.apiFetch(`/api/proposals/${id}/`, {
          method: "GET",
        });
        setProposal(response);
      } catch (err) {
        console.error("Error fetching proposal details:", err);
        setError("Failed to load proposal details");
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchProposalDetail();
    }
  }, [id]);

  if (loading)
    return (
      <MainLayout>
        <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-green-50 to-teal-50">
          <div className="flex justify-center items-center h-screen">
            <div className="text-center">
              <div className="relative mb-8">
                <div className="w-20 h-20 border-4 border-emerald-200 border-t-emerald-600 rounded-full animate-spin mx-auto"></div>
                <div
                  className="absolute inset-0 w-20 h-20 border-4 border-transparent border-t-emerald-400 rounded-full animate-spin mx-auto"
                  style={{
                    animationDirection: "reverse",
                    animationDuration: "1.5s",
                  }}
                ></div>
              </div>
              <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-xl border border-emerald-100">
                <h3 className="text-xl font-bold text-emerald-800 mb-2">
                  Loading Proposal
                </h3>
                <p className="text-emerald-600 animate-pulse">
                  Fetching proposal details...
                </p>
              </div>
            </div>
          </div>
        </div>
      </MainLayout>
    );

  if (error || !proposal)
    return (
      <MainLayout>
        <div className="min-h-screen bg-gradient-to-br from-red-50 via-rose-50 to-pink-50">
          <div className="flex justify-center items-center h-screen">
            <div className="text-center bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-xl border border-red-100">
              <div className="w-16 h-16 bg-gradient-to-r from-red-500 to-rose-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg
                  className="w-8 h-8 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z"
                  ></path>
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-red-800 mb-2">
                Error Loading Proposal
              </h3>
              <p className="text-red-600 text-lg">
                {error || "Proposal not found"}
              </p>
            </div>
          </div>
        </div>
      </MainLayout>
    );

  return (
    <MainLayout>
      <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-green-50 to-teal-50">
        <div className="max-w-5xl mx-auto px-4 py-8">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-emerald-600 via-green-600 to-teal-600 bg-clip-text text-transparent mb-4">
              Proposal Details
            </h1>
            <div className="w-24 h-1 bg-gradient-to-r from-emerald-500 to-teal-500 mx-auto rounded-full"></div>
          </div>

          <div className="bg-white/90 backdrop-blur-sm shadow-2xl rounded-3xl overflow-hidden border border-emerald-100/50 transform transition-all duration-500 hover:shadow-3xl">
            {/* Status Header */}
            <div className="bg-gradient-to-r from-emerald-50 via-green-50 to-teal-50 px-8 py-6 border-b border-emerald-100/50">
              <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4">
                <div>
                  <h2 className="text-3xl font-bold text-emerald-800 mb-2">
                    {proposal.job.title}
                  </h2>
                  <p className="text-emerald-600 font-medium flex items-center">
                    <svg
                      className="w-5 h-5 mr-2"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M8 7V3a2 2 0 012-2h4a2 2 0 012 2v4m-6 9l6-6m-6 0l6 6"
                      ></path>
                    </svg>
                    Submitted on{" "}
                    {new Date(proposal.created_at).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </p>
                </div>
                <span
                  className={`px-4 py-2 rounded-full text-sm font-bold ${getStatusBadge(
                    proposal.status
                  )} transform transition-all duration-300 hover:scale-105`}
                >
                  {proposal.status.toUpperCase()}
                </span>
              </div>
            </div>

            <div className="p-8 space-y-8">
              {/* Job Information */}
              <div className="relative">
                <div className="absolute left-0 top-0 w-1 h-full bg-gradient-to-b from-emerald-500 to-teal-500 rounded-full"></div>
                <div className="pl-6">
                  <h3 className="text-2xl font-bold text-gray-800 mb-4 flex items-center">
                    <svg
                      className="w-6 h-6 mr-3 text-emerald-600"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2-2v2m8 0V6a2 2 0 012 2v6.5"
                      ></path>
                    </svg>
                    Job Information
                  </h3>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="bg-gradient-to-r from-emerald-50 to-green-50 rounded-xl p-4 border border-emerald-100 transform transition-all duration-300 hover:scale-105">
                      <p className="text-emerald-700 font-medium mb-1">
                        Project Budget
                      </p>
                      <p className="text-3xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
                        ${proposal.job.budget}
                      </p>
                    </div>
                    <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-4 border border-blue-100 transform transition-all duration-300 hover:scale-105">
                      <p className="text-blue-700 font-medium mb-1">Category</p>
                      <p className="text-xl font-bold text-blue-800">
                        {proposal.job.category}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Job Description */}
              <div className="space-y-4">
                <h3 className="text-2xl font-bold text-gray-800 flex items-center">
                  <svg
                    className="w-6 h-6 mr-3 text-emerald-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                    ></path>
                  </svg>
                  Job Description
                </h3>
                <div className="bg-gradient-to-r from-gray-50 to-slate-50 rounded-xl p-6 border border-gray-200 transform transition-all duration-300 hover:shadow-lg">
                  <p className="text-gray-700 leading-relaxed whitespace-pre-wrap text-lg">
                    {proposal.job.description}
                  </p>
                </div>
              </div>

              {/* Job Skills */}
              {proposal.job.skills_required &&
                proposal.job.skills_required.length > 0 && (
                  <div className="space-y-4">
                    <h3 className="text-2xl font-bold text-gray-800 flex items-center">
                      <svg
                        className="w-6 h-6 mr-3 text-emerald-600"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
                        ></path>
                      </svg>
                      Skills Required
                    </h3>
                    <div className="flex flex-wrap gap-3">
                      {proposal.job.skills_required.map((skill, index) => (
                        <span
                          key={index}
                          className="bg-gradient-to-r from-blue-100 to-indigo-100 text-blue-800 px-4 py-2 rounded-full text-sm font-semibold border border-blue-200 transform transition-all duration-300 hover:scale-110 hover:shadow-md"
                          style={{
                            animationDelay: `${index * 100}ms`,
                            animation: "fadeInScale 0.5s ease-out forwards",
                          }}
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

              {/* Your Proposal */}
              <div className="border-t-2 border-gradient-to-r from-emerald-200 to-teal-200 pt-8">
                <h3 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
                  <svg
                    className="w-6 h-6 mr-3 text-emerald-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                    ></path>
                  </svg>
                  Your Proposal
                </h3>
                <div className="bg-gradient-to-r from-emerald-50 via-green-50 to-teal-50 rounded-2xl p-6 space-y-6 border border-emerald-200 transform transition-all duration-300 hover:shadow-lg">
                  <div className="bg-white/80 backdrop-blur-sm rounded-xl p-4 border border-emerald-100">
                    <p className="text-emerald-700 font-bold mb-2 flex items-center">
                      <svg
                        className="w-5 h-5 mr-2"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1"
                        ></path>
                      </svg>
                      Proposed Rate:
                    </p>
                    <p className="text-4xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
                      ${proposal.proposed_rate}/hour
                    </p>
                  </div>
                  <div className="bg-white/80 backdrop-blur-sm rounded-xl p-4 border border-emerald-100">
                    <p className="text-emerald-700 font-bold mb-3 flex items-center">
                      <svg
                        className="w-5 h-5 mr-2"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                        ></path>
                      </svg>
                      Cover Letter:
                    </p>
                    <div className="bg-white rounded-lg border border-emerald-200 p-4">
                      <p className="text-gray-700 leading-relaxed whitespace-pre-wrap text-lg">
                        {proposal.cover_letter}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex justify-center pt-8 border-t border-emerald-100">
                <button
                  onClick={() => navigate("/proposals")}
                  className="group bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white px-8 py-3 rounded-xl font-bold text-lg transition-all duration-300 transform hover:scale-105 hover:shadow-lg flex items-center"
                >
                  <svg
                    className="w-5 h-5 mr-2 transition-transform duration-300 group-hover:-translate-x-1"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M10 19l-7-7m0 0l7-7m-7 7h18"
                    ></path>
                  </svg>
                  Back to All Proposals
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeInScale {
          from {
            opacity: 0;
            transform: scale(0.8);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        .shadow-3xl {
          box-shadow: 0 35px 60px -12px rgba(0, 0, 0, 0.25);
        }
      `}</style>
    </MainLayout>
  );
}

export default ProposalDetail;
