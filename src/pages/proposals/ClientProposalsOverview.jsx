import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../utils/api";
import { toast } from "react-toastify";

const ClientProposalsOverview = () => {
  const navigate = useNavigate();
  const [overviewData, setOverviewData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProposalsOverview();
  }, []);

  const fetchProposalsOverview = async () => {
    try {
      const response = await api.apiFetch("/api/client/proposals-overview/", {
        method: "GET",
      });
      setOverviewData(response);
    } catch (error) {
      console.error("Error fetching proposals overview:", error);
      toast.error("Failed to load proposals overview");
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "accepted":
        return "bg-green-100 text-green-800";
      case "rejected":
        return "bg-red-100 text-red-800";
      default:
        return "bg-yellow-100 text-yellow-800";
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading proposals overview...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Proposals Overview
          </h1>
          <p className="text-gray-600">
            Manage all proposals received across your job postings
          </p>
        </div>

        {/* Summary Stats */}
        {overviewData?.summary && (
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="text-3xl font-bold text-indigo-600">
                {overviewData.summary.total_proposals}
              </div>
              <div className="text-gray-600">Total Proposals</div>
            </div>
            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="text-3xl font-bold text-yellow-600">
                {overviewData.summary.pending_proposals}
              </div>
              <div className="text-gray-600">Pending Review</div>
            </div>
            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="text-3xl font-bold text-green-600">
                {overviewData.summary.accepted_proposals}
              </div>
              <div className="text-gray-600">Accepted</div>
            </div>
            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="text-3xl font-bold text-red-600">
                {overviewData.summary.rejected_proposals}
              </div>
              <div className="text-gray-600">Rejected</div>
            </div>
          </div>
        )}

        {/* Jobs with Proposals */}
        {!overviewData?.jobs_with_proposals ||
        overviewData.jobs_with_proposals.length === 0 ? (
          <div className="bg-white rounded-lg shadow-md p-12 text-center">
            <div className="text-gray-400 mb-6">
              <svg
                className="mx-auto h-20 w-20"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"
                />
              </svg>
            </div>
            <h3 className="text-2xl font-semibold text-gray-900 mb-4">
              No Proposals Yet
            </h3>
            <p className="text-gray-600 mb-8 max-w-md mx-auto">
              Start receiving proposals by posting your first job! Once you post
              jobs, talented freelancers will discover them and submit their
              proposals here.
            </p>

            <div className="bg-gradient-to-r from-indigo-50 to-blue-50 rounded-lg p-6 mb-8 max-w-lg mx-auto">
              <h4 className="font-semibold text-indigo-900 mb-3">
                🚀 Get started in 3 easy steps:
              </h4>
              <div className="text-left text-sm text-indigo-800 space-y-3">
                <div className="flex items-start gap-3">
                  <span className="bg-indigo-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold flex-shrink-0 mt-0.5">
                    1
                  </span>
                  <span>Post a detailed job with clear requirements</span>
                </div>
                <div className="flex items-start gap-3">
                  <span className="bg-indigo-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold flex-shrink-0 mt-0.5">
                    2
                  </span>
                  <span>Wait for freelancers to submit their proposals</span>
                </div>
                <div className="flex items-start gap-3">
                  <span className="bg-indigo-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold flex-shrink-0 mt-0.5">
                    3
                  </span>
                  <span>Review profiles and select the best candidate</span>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => navigate("/jobs")}
                className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 px-8 rounded-lg transition duration-200 shadow-md hover:shadow-lg"
              >
                🎯 Post Your First Job
              </button>
              <button
                onClick={() => navigate("/my-jobs")}
                className="bg-gray-600 hover:bg-gray-700 text-white font-medium py-3 px-6 rounded-lg transition duration-200"
              >
                View My Jobs
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            {overviewData.jobs_with_proposals.map((jobData) => (
              <div
                key={jobData.job.id}
                className="bg-white rounded-lg shadow-md overflow-hidden"
              >
                <div className="border-l-4 border-indigo-500 p-6">
                  {/* Job Header */}
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold text-gray-900 mb-2">
                        {jobData.job.title}
                      </h3>
                      <div className="flex flex-wrap gap-4 text-sm text-gray-600 mb-3">
                        <span>Job ID: #{jobData.job.id}</span>
                        <span>
                          Posted: {formatDate(jobData.job.created_at)}
                        </span>
                        {jobData.job.budget && (
                          <span>
                            Budget: ${jobData.job.budget} (
                            {jobData.job.job_type})
                          </span>
                        )}
                      </div>
                    </div>
                    <button
                      onClick={() =>
                        navigate(`/client/jobs/${jobData.job.id}/proposals`)
                      }
                      className="bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2 px-4 rounded-lg transition duration-200"
                    >
                      View All Proposals
                    </button>
                  </div>

                  {/* Proposal Stats */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                    <div className="bg-gray-50 rounded-lg p-3 text-center">
                      <div className="text-lg font-bold text-gray-900">
                        {jobData.stats.total}
                      </div>
                      <div className="text-xs text-gray-600">Total</div>
                    </div>
                    <div className="bg-yellow-50 rounded-lg p-3 text-center">
                      <div className="text-lg font-bold text-yellow-600">
                        {jobData.stats.pending}
                      </div>
                      <div className="text-xs text-yellow-700">Pending</div>
                    </div>
                    <div className="bg-green-50 rounded-lg p-3 text-center">
                      <div className="text-lg font-bold text-green-600">
                        {jobData.stats.accepted}
                      </div>
                      <div className="text-xs text-green-700">Accepted</div>
                    </div>
                    <div className="bg-red-50 rounded-lg p-3 text-center">
                      <div className="text-lg font-bold text-red-600">
                        {jobData.stats.rejected}
                      </div>
                      <div className="text-xs text-red-700">Rejected</div>
                    </div>
                  </div>

                  {/* Recent Proposals Preview */}
                  {jobData.proposals && jobData.proposals.length > 0 && (
                    <div>
                      <h4 className="font-medium text-gray-900 mb-3">
                        Recent Proposals ({jobData.proposals.slice(0, 3).length}{" "}
                        of {jobData.proposals.length})
                      </h4>
                      <div className="space-y-3">
                        {jobData.proposals.slice(0, 3).map((proposal) => (
                          <div
                            key={proposal.id}
                            className="bg-gray-50 rounded-lg p-4"
                          >
                            <div className="flex justify-between items-start">
                              <div className="flex-1">
                                <div className="flex items-center gap-3 mb-2">
                                  <span className="font-medium text-gray-900">
                                    {proposal.freelancer.first_name &&
                                    proposal.freelancer.last_name
                                      ? `${proposal.freelancer.first_name} ${proposal.freelancer.last_name}`
                                      : proposal.freelancer.username}
                                  </span>
                                  <span
                                    className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(
                                      proposal.status
                                    )}`}
                                  >
                                    {proposal.status.charAt(0).toUpperCase() +
                                      proposal.status.slice(1)}
                                  </span>
                                </div>
                                <div className="text-sm text-gray-600">
                                  <span>@{proposal.freelancer.username}</span>
                                  <span className="mx-2">•</span>
                                  <span>{formatDate(proposal.created_at)}</span>
                                  <span className="mx-2">•</span>
                                  <span className="font-medium text-indigo-600">
                                    {proposal.proposed_rate
                                      ? `$${parseFloat(
                                          proposal.proposed_rate
                                        ).toFixed(2)}`
                                      : "Rate not specified"}
                                  </span>
                                </div>
                                <p className="text-sm text-gray-700 mt-2 line-clamp-2">
                                  {proposal.cover_letter.length > 120
                                    ? proposal.cover_letter.substring(0, 120) +
                                      "..."
                                    : proposal.cover_letter}
                                </p>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>

                      {jobData.proposals.length > 3 && (
                        <div className="mt-3 text-center">
                          <button
                            onClick={() =>
                              navigate(
                                `/client/jobs/${jobData.job.id}/proposals`
                              )
                            }
                            className="text-indigo-600 hover:text-indigo-800 font-medium text-sm"
                          >
                            View {jobData.proposals.length - 3} more proposals →
                          </button>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ClientProposalsOverview;
