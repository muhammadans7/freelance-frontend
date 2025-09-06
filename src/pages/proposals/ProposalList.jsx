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
      pending:
        "bg-gradient-to-r from-amber-100 to-yellow-100 text-amber-800 border border-amber-200 shadow-sm",
      accepted:
        "bg-gradient-to-r from-emerald-100 to-green-100 text-emerald-800 border border-emerald-200 shadow-sm",
      rejected:
        "bg-gradient-to-r from-rose-100 to-red-100 text-rose-800 border border-rose-200 shadow-sm",
    };

    return statusStyles[status] || statusStyles.pending;
  };

  if (loading)
    return (
      <MainLayout>
        <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-green-50 to-teal-50">
          <div className="flex justify-center items-center h-screen">
            <div className="text-center">
              <div className="relative">
                <div className="w-16 h-16 border-4 border-emerald-200 border-t-emerald-600 rounded-full animate-spin mx-auto mb-4"></div>
                <div
                  className="absolute inset-0 w-16 h-16 border-4 border-transparent border-t-emerald-400 rounded-full animate-spin mx-auto"
                  style={{
                    animationDirection: "reverse",
                    animationDuration: "1.5s",
                  }}
                ></div>
              </div>
              <p className="text-emerald-700 text-lg font-medium animate-pulse">
                Loading your proposals...
              </p>
            </div>
          </div>
        </div>
      </MainLayout>
    );

  if (error)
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
              <p className="text-red-600 text-lg font-medium">{error}</p>
            </div>
          </div>
        </div>
      </MainLayout>
    );

  if (proposals.length === 0)
    return (
      <MainLayout>
        <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-green-50 to-teal-50">
          <div className="flex flex-col justify-center items-center h-screen">
            <div className="text-center bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-xl border border-emerald-100">
              <div className="w-20 h-20 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg
                  className="w-10 h-10 text-white"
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
              </div>
              <h3 className="text-2xl font-bold text-emerald-800 mb-2">
                No Proposals Yet
              </h3>
              <p className="text-emerald-600 text-lg">
                Start building your freelance career by submitting your first
                proposal!
              </p>
            </div>
          </div>
        </div>
      </MainLayout>
    );

  return (
    <MainLayout>
      <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-green-50 to-teal-50">
        <div className="max-w-7xl mx-auto px-4 py-8">
          {/* Header with gradient */}
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-emerald-600 via-green-600 to-teal-600 bg-clip-text text-transparent mb-4">
              My Proposals
            </h1>
            <p className="text-emerald-700/80 text-lg font-medium">
              Track your submitted proposals and their status
            </p>
            <div className="w-24 h-1 bg-gradient-to-r from-emerald-500 to-teal-500 mx-auto mt-4 rounded-full"></div>
          </div>

          {/* Proposals Grid */}
          <div className="grid gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {proposals.map((proposal, index) => (
              <div
                key={proposal.id}
                className="group relative bg-white/80 backdrop-blur-sm shadow-lg rounded-2xl p-6 border border-emerald-100/50 hover:shadow-2xl hover:bg-white transition-all duration-500 cursor-pointer transform hover:-translate-y-2 hover:scale-[1.02]"
                onClick={() => handleViewProposal(proposal.id)}
                style={{
                  animationDelay: `${index * 100}ms`,
                  animation: "fadeInUp 0.6s ease-out forwards",
                }}
              >
                {/* Gradient overlay on hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 to-teal-500/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                {/* Content */}
                <div className="relative z-10">
                  <div className="flex justify-between items-start mb-4">
                    <h2 className="text-xl font-bold text-emerald-800 flex-1 mr-3 group-hover:text-emerald-900 transition-colors duration-300 line-clamp-2">
                      {proposal.job.title}
                    </h2>
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-bold whitespace-nowrap ${getStatusBadge(
                        proposal.status
                      )}`}
                    >
                      {proposal.status.toUpperCase()}
                    </span>
                  </div>

                  {/* Budget with gradient */}
                  <div className="mb-4">
                    <div className="bg-gradient-to-r from-emerald-50 to-teal-50 rounded-lg p-3 border border-emerald-100">
                      <p className="text-sm text-emerald-700 font-medium mb-1">
                        Project Budget
                      </p>
                      <p className="text-2xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
                        ${proposal.job.budget}
                      </p>
                    </div>
                  </div>

                  {/* Cover Letter Preview */}
                  <div className="mb-6">
                    <p className="text-gray-700 text-sm leading-relaxed line-clamp-3">
                      {proposal.cover_letter.length > 120
                        ? `${proposal.cover_letter.substring(0, 120)}...`
                        : proposal.cover_letter}
                    </p>
                  </div>

                  {/* Footer */}
                  <div className="flex justify-between items-center pt-4 border-t border-emerald-100">
                    <div className="text-left">
                      <p className="text-sm text-emerald-600 font-medium">
                        Your Rate
                      </p>
                      <p className="text-xl font-bold text-emerald-700">
                        ${proposal.proposed_rate}/hr
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-emerald-500 font-medium">
                        Submitted
                      </p>
                      <p className="text-xs text-emerald-600 font-semibold">
                        {new Date(proposal.created_at).toLocaleDateString(
                          "en-US",
                          {
                            month: "short",
                            day: "numeric",
                          }
                        )}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Hover indicator */}
                <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-300 transform group-hover:scale-110">
                  <div className="w-3 h-3 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .line-clamp-2 {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }

        .line-clamp-3 {
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      `}</style>
    </MainLayout>
  );
}

export default ProposalList;
