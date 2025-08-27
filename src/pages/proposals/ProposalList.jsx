import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import MainLayout from "../../components/layout/MainLayout";
import api from "../../utils/api";

function ProposalList() {
  const [proposals, setProposals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleViewProposal = (proposalId) => {
    navigate(`/proposals/${proposalId}`);
  };

  useEffect(() => {
    const fetchProposals = async () => {
      try {
        const response = await api.apiFetch("/api/my-proposals/", {
          method: "GET",
        });
        // Backend returns data directly as an array, not wrapped in a proposals property
        setProposals(response || []);
      } catch (err) {
        console.error("Error fetching proposals:", err);
        setError("Unable to load proposals. Please try again later.");
      } finally {
        setLoading(false);
      }
    };
    fetchProposals();
  }, []);

  const getStatusBadge = (status) => {
    const statusStyles = {
      pending: "bg-yellow-100 text-yellow-800",
      accepted: "bg-green-100 text-green-800",
      rejected: "bg-red-100 text-red-800",
    };

    return (
      <span
        className={`px-2 py-1 text-xs font-semibold rounded-full ${
          statusStyles[status] || statusStyles.pending
        }`}
      >
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </span>
    );
  };

  if (loading)
    return (
      <MainLayout>
        <div className="flex justify-center items-center h-screen text-green-700 text-lg">
          Loading proposals...
        </div>
      </MainLayout>
    );

  if (error)
    return (
      <MainLayout>
        <div className="flex justify-center items-center h-screen text-red-500 text-lg">
          {error}
        </div>
      </MainLayout>
    );

  if (proposals.length === 0)
    return (
      <MainLayout>
        <div className="flex flex-col justify-center items-center h-screen text-green-700 text-lg">
          You have not submitted any proposals yet
        </div>
      </MainLayout>
    );

  return (
    <MainLayout>
      <div className="max-w-6xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-green-800 mb-6">My Proposals</h1>
        <div className="grid gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          {proposals.map((proposal) => (
            <div
              key={proposal.id}
              className="bg-white shadow-md rounded-xl p-6 border border-green-200 hover:shadow-lg transition-all duration-300 cursor-pointer transform hover:scale-105"
              onClick={() => handleViewProposal(proposal.id)}
            >
              <div className="flex justify-between items-start mb-3">
                <h2 className="text-xl font-semibold text-green-800 flex-1 mr-2">
                  {proposal.job.title}
                </h2>
                <span
                  className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusBadge(
                    proposal.status
                  )}`}
                >
                  {proposal.status.toUpperCase()}
                </span>
              </div>

              <div className="mb-3">
                <p className="text-sm text-gray-600 mb-1">
                  <span className="font-medium">Client:</span>{" "}
                  {proposal.job.client.first_name}{" "}
                  {proposal.job.client.last_name}
                </p>
                <p className="text-sm text-gray-600">
                  <span className="font-medium">Budget:</span> $
                  {proposal.job.budget}
                </p>
              </div>

              <div className="mb-4">
                <p className="text-gray-700 text-sm line-clamp-3">
                  {proposal.cover_letter.length > 100
                    ? `${proposal.cover_letter.substring(0, 100)}...`
                    : proposal.cover_letter}
                </p>
              </div>

              <div className="flex justify-between items-center">
                <p className="text-green-700 font-bold text-lg">
                  ${proposal.proposed_rate}/hr
                </p>
                <p className="text-xs text-gray-500">
                  Sent: {new Date(proposal.created_at).toLocaleDateString()}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </MainLayout>
  );
}

export default ProposalList;
