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
        return "bg-green-100 text-green-800 border border-green-200";
      case "rejected":
        return "bg-red-100 text-red-800 border border-red-200";
      case "pending":
        return "bg-yellow-100 text-yellow-800 border border-yellow-200";
      default:
        return "bg-gray-100 text-gray-800 border border-gray-200";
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
        <div className="flex justify-center items-center h-screen">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-green-500"></div>
        </div>
      </MainLayout>
    );

  if (error || !proposal)
    return (
      <MainLayout>
        <div className="flex justify-center items-center h-screen text-red-500 text-lg">
          {error || "Proposal not found"}
        </div>
      </MainLayout>
    );

  return (
    <MainLayout>
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Header with back button */}
        <div className="flex items-center mb-6">
          <button
            onClick={() => navigate("/proposals")}
            className="mr-4 text-green-600 hover:text-green-800 font-medium flex items-center"
          >
            ← Back to Proposals
          </button>
          <h1 className="text-3xl font-bold text-green-800">
            Proposal Details
          </h1>
        </div>

        <div className="bg-white shadow-lg rounded-xl overflow-hidden">
          {/* Status Header */}
          <div className="bg-green-50 px-6 py-4 border-b border-green-100">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-semibold text-green-800">
                {proposal.job.title}
              </h2>
              <span
                className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusBadge(
                  proposal.status
                )}`}
              >
                {proposal.status.toUpperCase()}
              </span>
            </div>
            <p className="text-green-600 mt-1">
              Submitted on{" "}
              {new Date(proposal.created_at).toLocaleDateString("en-US", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </p>
          </div>

          <div className="p-6 space-y-6">
            {/* Job Information */}
            <div className="border-l-4 border-green-500 pl-4">
              <h3 className="text-xl font-semibold text-gray-800 mb-3">
                Job Information
              </h3>
              <div className="space-y-2">
                <p>
                  <span className="font-medium text-gray-600">Client:</span>{" "}
                  {proposal.job.client.first_name}{" "}
                  {proposal.job.client.last_name}
                </p>
                <p>
                  <span className="font-medium text-gray-600">Budget:</span>{" "}
                  <span className="text-green-700 font-bold">
                    ${proposal.job.budget}
                  </span>
                </p>
                <p>
                  <span className="font-medium text-gray-600">Category:</span>{" "}
                  {proposal.job.category}
                </p>
                <p>
                  <span className="font-medium text-gray-600">Duration:</span>{" "}
                  {proposal.job.duration}
                </p>
                <p>
                  <span className="font-medium text-gray-600">
                    Experience Level:
                  </span>{" "}
                  {proposal.job.experience_level}
                </p>
              </div>
            </div>

            {/* Job Description */}
            <div>
              <h3 className="text-xl font-semibold text-gray-800 mb-3">
                Job Description
              </h3>
              <div className="bg-gray-50 rounded-lg p-4">
                <p className="text-gray-700 whitespace-pre-wrap">
                  {proposal.job.description}
                </p>
              </div>
            </div>

            {/* Job Skills */}
            {proposal.job.skills_required &&
              proposal.job.skills_required.length > 0 && (
                <div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-3">
                    Skills Required
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {proposal.job.skills_required.map((skill, index) => (
                      <span
                        key={index}
                        className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm border border-blue-200"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              )}

            {/* Your Proposal */}
            <div className="border-t pt-6">
              <h3 className="text-xl font-semibold text-gray-800 mb-3">
                Your Proposal
              </h3>
              <div className="bg-green-50 rounded-lg p-4 space-y-4">
                <div>
                  <p className="font-medium text-gray-600 mb-2">
                    Proposed Rate:
                  </p>
                  <p className="text-2xl font-bold text-green-700">
                    ${proposal.proposed_rate}/hour
                  </p>
                </div>
                <div>
                  <p className="font-medium text-gray-600 mb-2">
                    Cover Letter:
                  </p>
                  <div className="bg-white rounded border p-3">
                    <p className="text-gray-700 whitespace-pre-wrap">
                      {proposal.cover_letter}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex justify-between items-center pt-6 border-t">
              <button
                onClick={() => navigate("/proposals")}
                className="bg-gray-500 text-white px-6 py-2 rounded-lg hover:bg-gray-600 transition-colors"
              >
                Back to All Proposals
              </button>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}

export default ProposalDetail;
