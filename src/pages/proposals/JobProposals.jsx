import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../../utils/api";

const JobProposals = () => {
  const { jobId } = useParams();
  const navigate = useNavigate();
  const [jobData, setJobData] = useState(null);
  const [proposals, setProposals] = useState([]);
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchJobProposals();
  }, [jobId]);

  const fetchJobProposals = async () => {
    try {
      const response = await api.apiFetch(
        `/api/jobs/${jobId}/received-proposals/`,
        {
          method: "GET",
        }
      );
      setJobData(response.job);
      setProposals(response.proposals || []);
      setSummary(response.summary);
      setError(null);
    } catch (error) {
      console.error("Error fetching job proposals:", error);
      setError(
        "Unable to load job proposals. This job may not exist or you don't have permission to view it."
      );
      setJobData(null);
      setProposals([]);
      setSummary(null);
    } finally {
      setLoading(false);
    }
  };

  const handleProposalAction = async (proposalId, action) => {
    setActionLoading(proposalId);
    try {
      const response = await api.apiFetch(
        `/api/proposals/${proposalId}/action/`,
        {
          method: "PATCH",
          body: JSON.stringify({ action }),
        }
      );

      // Update the proposal status in the state
      setProposals((prevProposals) =>
        prevProposals.map((proposal) =>
          proposal.id === proposalId
            ? {
                ...proposal,
                status: action === "accept" ? "accepted" : "rejected",
              }
            : proposal
        )
      );

      // If accepting, update other proposals to rejected
      if (action === "accept") {
        setProposals((prevProposals) =>
          prevProposals.map((proposal) =>
            proposal.id !== proposalId && proposal.status === "pending"
              ? { ...proposal, status: "rejected" }
              : proposal
          )
        );
      }

      // Update summary
      fetchJobProposals();
    } catch (error) {
      console.error("Error updating proposal:", error);
      // Just log the error, don't show toast
    } finally {
      setActionLoading(null);
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const formatRate = (rate) => {
    return rate ? `$${parseFloat(rate).toFixed(2)}` : "Rate not specified";
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "accepted":
        return "bg-green-100 text-green-800 border-green-200";
      case "rejected":
        return "bg-red-100 text-red-800 border-red-200";
      default:
        return "bg-yellow-100 text-yellow-800 border-yellow-200";
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading proposals...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-lg shadow-md p-12 text-center">
            <div className="text-red-400 mb-4">
              <svg
                className="mx-auto h-16 w-16"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              Unable to Load Job
            </h3>
            <p className="text-gray-600 mb-6">{error}</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          {jobData && (
            <div className="bg-white rounded-lg shadow-md p-6">
              <h1 className="text-2xl font-bold text-gray-900 mb-2">
                {jobData.title}
              </h1>
              <div className="flex flex-wrap gap-4 text-sm text-gray-600">
                {jobData.budget && (
                  <span>
                    Budget: ${jobData.budget} ({jobData.job_type})
                  </span>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Summary Stats */}
        {summary && (
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="text-2xl font-bold text-indigo-600">
                {summary.total_proposals}
              </div>
              <div className="text-gray-600">Total Proposals</div>
            </div>
            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="text-2xl font-bold text-yellow-600">
                {summary.pending_proposals}
              </div>
              <div className="text-gray-600">Pending</div>
            </div>
            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="text-2xl font-bold text-green-600">
                {summary.accepted_proposals}
              </div>
              <div className="text-gray-600">Accepted</div>
            </div>
            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="text-2xl font-bold text-red-600">
                {summary.rejected_proposals}
              </div>
              <div className="text-gray-600">Rejected</div>
            </div>
          </div>
        )}

        {/* Proposals List */}
        {proposals.length === 0 ? (
          <div className="bg-white rounded-lg shadow-md p-12 text-center">
            <div className="text-gray-400 mb-6">
              <svg
                className="mx-auto h-16 w-16"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                />
              </svg>
            </div>
            <h3 className="text-2xl font-semibold text-gray-900 mb-3">
              No Proposals Yet
            </h3>
            <p className="text-gray-600 mb-6 max-w-md mx-auto">
              Your job posting is live and visible to freelancers! Proposals
              will appear here once talented freelancers discover your project
              and submit their applications.
            </p>

            <div className="bg-blue-50 rounded-lg p-6 mb-6 max-w-lg mx-auto">
              <h4 className="font-semibold text-blue-900 mb-3">
                💡 Tips to attract more proposals:
              </h4>
              <ul className="text-left text-sm text-blue-800 space-y-2">
                <li>• Make sure your job title is clear and specific</li>
                <li>• Include detailed requirements and expectations</li>
                <li>• Set a competitive budget range</li>
                <li>• Add relevant skills and technologies needed</li>
              </ul>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <button
                onClick={() => navigate(`/job/${jobData?.id}`)}
                className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-lg transition duration-200"
              >
                View Job Details
              </button>
              <button
                onClick={() => navigate(`/jobs/update/${jobData?.id}`)}
                className="px-6 py-3 bg-green-600 hover:bg-green-700 text-white font-medium rounded-lg transition duration-200"
              >
                Edit Job Posting
              </button>
              <button
                onClick={() => navigate("/all-jobs")}
                className="px-6 py-3 bg-gray-600 hover:bg-gray-700 text-white font-medium rounded-lg transition duration-200"
              >
                Browse All Jobs
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            {proposals.map((proposal) => {
              try {
                return (
                  <div
                    key={proposal.id}
                    className="bg-white rounded-lg shadow-md overflow-hidden"
                  >
                    <div className="p-6">
                      <div className="flex justify-between items-start mb-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <h3 className="text-lg font-semibold text-gray-900">
                              {proposal.freelancer.first_name &&
                              proposal.freelancer.last_name
                                ? `${proposal.freelancer.first_name} ${proposal.freelancer.last_name}`
                                : proposal.freelancer.username}
                            </h3>
                            <span
                              className={`px-2 py-1 rounded-full text-xs font-medium border ${getStatusColor(
                                proposal.status
                              )}`}
                            >
                              {proposal.status.charAt(0).toUpperCase() +
                                proposal.status.slice(1)}
                            </span>
                          </div>

                          <div className="text-sm text-gray-600 mb-3">
                            <span>@{proposal.freelancer.username}</span>
                            <span className="mx-2">•</span>
                            <span>{formatDate(proposal.created_at)}</span>
                            <span className="mx-2">•</span>
                            <span className="font-medium text-indigo-600">
                              {formatRate(proposal.proposed_rate)}
                            </span>
                          </div>

                          {/* Freelancer Profile Info */}
                          {proposal.freelancer.profile && (
                            <div className="mb-4 p-4 bg-gray-50 rounded-lg">
                              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                                {proposal.freelancer.profile
                                  .experience_level && (
                                  <div>
                                    <span className="font-medium text-gray-700">
                                      Experience:
                                    </span>
                                    <span className="ml-1 text-gray-600">
                                      {proposal.freelancer.profile.experience_level
                                        .charAt(0)
                                        .toUpperCase() +
                                        proposal.freelancer.profile.experience_level.slice(
                                          1
                                        )}
                                    </span>
                                  </div>
                                )}
                                {proposal.freelancer.profile.hourly_rate && (
                                  <div>
                                    <span className="font-medium text-gray-700">
                                      Hourly Rate:
                                    </span>
                                    <span className="ml-1 text-gray-600">
                                      ${proposal.freelancer.profile.hourly_rate}
                                      /hr
                                    </span>
                                  </div>
                                )}
                                {proposal.freelancer.profile.skills && (
                                  <div>
                                    <span className="font-medium text-gray-700">
                                      Skills:
                                    </span>
                                    <span className="ml-1 text-gray-600">
                                      {(() => {
                                        try {
                                          const skills =
                                            proposal.freelancer.profile.skills;
                                          if (Array.isArray(skills)) {
                                            return skills
                                              .slice(0, 3)
                                              .join(", ");
                                          } else if (
                                            typeof skills === "string"
                                          ) {
                                            return skills
                                              .split(",")
                                              .slice(0, 3)
                                              .join(", ");
                                          } else {
                                            return "Not specified";
                                          }
                                        } catch (error) {
                                          console.error(
                                            "Error processing skills:",
                                            error
                                          );
                                          return "Not specified";
                                        }
                                      })()}
                                    </span>
                                  </div>
                                )}
                              </div>
                              {proposal.freelancer.profile.bio && (
                                <div className="mt-3">
                                  <span className="font-medium text-gray-700">
                                    Bio:
                                  </span>
                                  <p className="mt-1 text-gray-600 text-sm">
                                    {(() => {
                                      try {
                                        const bio =
                                          proposal.freelancer.profile.bio;
                                        if (typeof bio === "string") {
                                          return bio.length > 150
                                            ? bio.substring(0, 150) + "..."
                                            : bio;
                                        }
                                        return "No bio available";
                                      } catch (error) {
                                        console.error(
                                          "Error processing bio:",
                                          error
                                        );
                                        return "No bio available";
                                      }
                                    })()}
                                  </p>
                                </div>
                              )}
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Cover Letter */}
                      <div className="mb-6">
                        <h4 className="font-medium text-gray-900 mb-2">
                          Cover Letter
                        </h4>
                        <div className="bg-gray-50 rounded-lg p-4">
                          <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">
                            {proposal.cover_letter}
                          </p>
                        </div>
                      </div>

                      {/* Action Buttons */}
                      {proposal.status === "pending" && (
                        <div className="flex gap-3 pt-4 border-t">
                          <button
                            onClick={() =>
                              handleProposalAction(proposal.id, "accept")
                            }
                            disabled={actionLoading === proposal.id}
                            className="flex-1 bg-green-600 hover:bg-green-700 disabled:bg-green-300 text-white font-medium py-2 px-4 rounded-lg transition duration-200"
                          >
                            {actionLoading === proposal.id
                              ? "Processing..."
                              : "Accept Proposal"}
                          </button>
                          <button
                            onClick={() =>
                              handleProposalAction(proposal.id, "reject")
                            }
                            disabled={actionLoading === proposal.id}
                            className="flex-1 bg-red-600 hover:bg-red-700 disabled:bg-red-300 text-white font-medium py-2 px-4 rounded-lg transition duration-200"
                          >
                            {actionLoading === proposal.id
                              ? "Processing..."
                              : "Reject Proposal"}
                          </button>
                        </div>
                      )}

                      {proposal.status === "accepted" && (
                        <div className="pt-4 border-t">
                          <div className="bg-green-100 text-green-800 font-medium py-2 px-4 rounded-lg text-center">
                            ✓ Proposal Accepted - Project Ready to Start
                          </div>
                        </div>
                      )}

                      {proposal.status === "rejected" && (
                        <div className="pt-4 border-t">
                          <div className="bg-red-100 text-red-800 font-medium py-2 px-4 rounded-lg text-center">
                            ✗ Proposal Rejected
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                );
              } catch (error) {
                console.error("Error rendering proposal:", error);
                return (
                  <div
                    key={proposal.id || Math.random()}
                    className="bg-red-50 border border-red-200 rounded-lg p-4"
                  >
                    <p className="text-red-600">
                      Error displaying proposal. Please refresh the page.
                    </p>
                  </div>
                );
              }
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default JobProposals;
