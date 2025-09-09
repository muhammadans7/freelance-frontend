import { useParams, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { toast } from "react-toastify";
import MainLayout from "../../components/layout/MainLayout";
import api from "../../utils/api";

export default function JobDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [userRole, setUserRole] = useState(null);
  const [currentUser, setCurrentUser] = useState(null);
  const [showProposalModal, setShowProposalModal] = useState(false);
  const [proposalData, setProposalData] = useState({
    cover_letter: "",
    proposed_rate: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [hasProposal, setHasProposal] = useState(false);
  const [authChecking, setAuthChecking] = useState(true);

  useEffect(() => {
    // Immediate synchronous auth check
    const token = api.getToken();
    if (!token) {
      // No delay needed - redirect immediately for better UX
      navigate("/login", {
        replace: true,
        state: { from: `/job/${id}` },
      });
      return;
    }

    // If we have a token, proceed with async verification
    const fetchJobDetails = async () => {
      setAuthChecking(false); // Token exists, proceeding

      try {
        // User has a token - verify it's valid and get user info
        let userRes = null;
        try {
          userRes = await api.apiFetch("/api/auth/me/", { method: "GET" });
          setUserRole(userRes.role);
          setCurrentUser(userRes);
        } catch (authErr) {
          // Token is invalid - redirect to login immediately
          navigate("/login", {
            replace: true,
            state: { from: `/job/${id}` },
          });
          return;
        }

        // Get job details
        const jobRes = await api.apiFetch(`/api/jobs/${id}/`, {
          method: "GET",
        });
        setJob(jobRes);

        // Check if freelancer already has a proposal for this job
        if (userRes && userRes.role === "freelancer") {
          try {
            await api.apiFetch(`/api/jobs/${id}/proposals/`, { method: "GET" });
            setHasProposal(true);
          } catch (err) {
            if (err.status !== 404) {
              console.error("Error checking proposal:", err);
            }
          }
        }
      } catch (err) {
        setError("Failed to load job details");
        console.error("Error:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchJobDetails(); // Call the async function
  }, [id, navigate]);

  const handleProposalSubmit = async () => {
    if (!proposalData.cover_letter.trim()) {
      toast.error("Please write a cover letter");
      return;
    }

    setSubmitting(true);
    try {
      await api.apiFetch(`/api/jobs/${id}/proposals/`, {
        method: "POST",
        body: {
          cover_letter: proposalData.cover_letter,
          proposed_rate: proposalData.proposed_rate
            ? parseFloat(proposalData.proposed_rate)
            : null,
        },
      });

      setHasProposal(true);
      setShowProposalModal(false);
      toast.success("Proposal sent successfully!");
    } catch (err) {
      toast.error(err?.data?.message || "Failed to send proposal");
    } finally {
      setSubmitting(false);
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return "N/A";
    const date = new Date(dateString);
    if (isNaN(date.getTime())) return "N/A";
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const formatBudget = (budget) => {
    if (!budget || isNaN(parseFloat(budget))) return "N/A";
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(parseFloat(budget));
  };

  const getExperienceLevelDisplay = (level) => {
    if (!level) return "Not specified";
    const levels = {
      beginner: "Beginner",
      intermediate: "Intermediate",
      expert: "Expert",
    };
    return levels[level] || level;
  };

  const getProjectDurationDisplay = (duration) => {
    if (!duration) return "Not specified";
    const durations = {
      short_term: "Short Term (1-30 days)",
      medium_term: "Medium Term (1-3 months)",
      long_term: "Long Term (3+ months)",
    };
    return durations[duration] || duration;
  };

  const getJobTypeDisplay = (type) => {
    if (!type) return "Not specified";
    const types = {
      fixed_price: "Fixed Price",
      hourly: "Hourly Rate",
    };
    return types[type] || type;
  };

  if (loading || authChecking) {
    return (
      <MainLayout>
        <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 py-8">
          <div className="max-w-4xl mx-auto px-4">
            <div className="flex justify-center items-center h-64">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-green-600"></div>
              <span className="ml-3 text-green-700 text-sm">
                {authChecking
                  ? "Verifying access..."
                  : "Loading job details..."}
              </span>
            </div>
          </div>
        </div>
      </MainLayout>
    );
  }

  if (error || !job) {
    return (
      <MainLayout>
        <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 py-8">
          <div className="max-w-4xl mx-auto px-4">
            <div className="bg-white rounded-2xl shadow-xl p-8 text-center">
              <div className="w-16 h-16 mx-auto mb-4 bg-red-100 rounded-full flex items-center justify-center">
                <svg
                  className="w-8 h-8 text-red-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
              <h2 className="text-2xl font-bold text-gray-800 mb-2">
                Job Not Found
              </h2>
              <p className="text-gray-600 mb-6">
                {error ||
                  "The job you're looking for doesn't exist or has been removed."}
              </p>
              <button
                onClick={() => navigate("/all-jobs")}
                className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-semibold"
              >
                Browse All Jobs
              </button>
            </div>
          </div>
        </div>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 py-8">
        <div className="max-w-4xl mx-auto px-4">
          {/* Header */}
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden mb-6">
            <div className="bg-gradient-to-r from-green-600 to-blue-600 px-8 py-6 text-white">
              <button
                onClick={() => navigate(-1)}
                className="inline-flex items-center text-white/80 hover:text-white mb-4 transition-colors"
              >
                <svg
                  className="w-5 h-5 mr-2"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 19l-7-7 7-7"
                  />
                </svg>
                Back
              </button>
              <h1 className="text-3xl font-bold mb-2">
                {job?.title || "Untitled Job"}
              </h1>
              <div className="flex items-center space-x-4 text-sm">
                <div className="inline-block px-3 py-1 bg-white/20 rounded-full capitalize">
                  {job?.category || "General"}
                </div>
                <span>Posted {formatDate(job?.created_at)}</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-6">
              {/* Job Description */}
              <div className="bg-white rounded-2xl shadow-xl p-8">
                <h2 className="text-2xl font-bold text-gray-800 mb-4">
                  Project Description
                </h2>
                <div className="prose prose-gray max-w-none">
                  <p className="text-gray-700 text-lg leading-relaxed whitespace-pre-wrap">
                    {job?.description || "No description available"}
                  </p>
                </div>
              </div>

              {/* Skills Required */}
              {job?.skills_required &&
                Array.isArray(job.skills_required) &&
                job.skills_required.length > 0 && (
                  <div className="bg-white rounded-2xl shadow-xl p-8">
                    <h2 className="text-2xl font-bold text-gray-800 mb-4">
                      Required Skills
                    </h2>
                    <div className="flex flex-wrap gap-3">
                      {job.skills_required.map((skill, index) => (
                        <span
                          key={index}
                          className="px-4 py-2 bg-blue-100 text-blue-800 rounded-full text-sm font-medium"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

              {/* Client Information */}
              <div className="bg-white rounded-2xl shadow-xl p-8">
                <h2 className="text-2xl font-bold text-gray-800 mb-4">
                  About the Client
                </h2>
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-green-400 to-blue-500 rounded-full flex items-center justify-center">
                    <span className="text-white font-bold text-lg">
                      {job.client?.username?.charAt(0).toUpperCase() || "C"}
                    </span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg text-gray-800">
                      {job.client?.username || "Anonymous Client"}
                    </h3>
                    <p className="text-gray-600">
                      {job.client?.email || "Client information not available"}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Job Details Card */}
              <div className="bg-white rounded-2xl shadow-xl p-6 sticky top-6">
                <h3 className="text-xl font-bold text-gray-800 mb-6">
                  Job Details
                </h3>

                <div className="space-y-4">
                  <div className="flex justify-between items-center py-2 border-b border-gray-100">
                    <span className="text-sm font-medium text-gray-600">
                      Budget
                    </span>
                    <span className="text-lg font-bold text-green-600">
                      {formatBudget(job?.budget)}
                    </span>
                  </div>

                  <div className="flex justify-between items-center py-2 border-b border-gray-100">
                    <span className="text-sm font-medium text-gray-600">
                      Deadline
                    </span>
                    <span className="text-sm font-semibold text-gray-800">
                      {formatDate(job?.deadline)}
                    </span>
                  </div>

                  <div className="flex justify-between items-center py-2 border-b border-gray-100">
                    <span className="text-sm font-medium text-gray-600">
                      Project Type
                    </span>
                    <span className="text-sm font-semibold text-gray-800">
                      {getJobTypeDisplay(job?.job_type)}
                    </span>
                  </div>

                  <div className="flex justify-between items-center py-2 border-b border-gray-100">
                    <span className="text-sm font-medium text-gray-600">
                      Duration
                    </span>
                    <span className="text-sm font-semibold text-gray-800">
                      {getProjectDurationDisplay(job?.project_duration)}
                    </span>
                  </div>

                  <div className="flex justify-between items-center py-2">
                    <span className="text-sm font-medium text-gray-600">
                      Experience Level
                    </span>
                    <span className="text-sm font-semibold text-gray-800">
                      {getExperienceLevelDisplay(job?.experience_level)}
                    </span>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="mt-8 space-y-3">
                  {userRole === "freelancer" && (
                    <>
                      {hasProposal ? (
                        <button
                          disabled
                          className="w-full px-6 py-3 bg-gray-400 text-white rounded-lg cursor-not-allowed font-semibold"
                        >
                          Proposal Sent ✓
                        </button>
                      ) : (
                        <button
                          onClick={() => setShowProposalModal(true)}
                          className="w-full px-6 py-3 bg-gradient-to-r from-green-600 to-blue-600 text-white rounded-lg hover:from-green-700 hover:to-blue-700 transition-all font-semibold shadow-lg hover:shadow-xl"
                        >
                          Send Proposal
                        </button>
                      )}
                    </>
                  )}

                  {userRole === "client" &&
                    currentUser &&
                    job?.client?.id === currentUser.id && (
                      <div className="space-y-3">
                        <button
                          onClick={() => navigate(`/jobs/update/${job?.id}`)}
                          className="w-full px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-semibold"
                        >
                          Edit Job
                        </button>
                        <button
                          onClick={() => navigate("/my-jobs")}
                          className="w-full px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-semibold"
                        >
                          Back to My Jobs
                        </button>
                      </div>
                    )}

                  {userRole === "client" &&
                    currentUser &&
                    job?.client?.id !== currentUser.id && (
                      <div className="space-y-3">
                        <button
                          onClick={() => navigate("/all-jobs")}
                          className="w-full px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-semibold"
                        >
                          Back to All Jobs
                        </button>
                        <button
                          onClick={() => navigate("/my-jobs")}
                          className="w-full px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors font-semibold"
                        >
                          View My Jobs
                        </button>
                      </div>
                    )}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Proposal Modal */}
        {showProposalModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full mx-4 transform transition-all">
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-bold text-gray-800">
                    Send Proposal
                  </h3>
                  <button
                    onClick={() => setShowProposalModal(false)}
                    className="text-gray-400 hover:text-gray-600 transition-colors"
                  >
                    <svg
                      className="w-6 h-6"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M6 18L18 6M6 6l12 12"
                      />
                    </svg>
                  </button>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Cover Letter *
                    </label>
                    <textarea
                      value={proposalData.cover_letter}
                      onChange={(e) =>
                        setProposalData((prev) => ({
                          ...prev,
                          cover_letter: e.target.value,
                        }))
                      }
                      rows={5}
                      className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent resize-none"
                      placeholder="Explain why you're the best fit for this project..."
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Proposed Rate (Optional)
                    </label>
                    <input
                      type="number"
                      step="0.01"
                      value={proposalData.proposed_rate}
                      onChange={(e) =>
                        setProposalData((prev) => ({
                          ...prev,
                          proposed_rate: e.target.value,
                        }))
                      }
                      className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                      placeholder="Enter your proposed rate"
                    />
                  </div>
                </div>

                <div className="flex gap-3 mt-6">
                  <button
                    onClick={handleProposalSubmit}
                    disabled={submitting}
                    className="flex-1 px-4 py-3 bg-gradient-to-r from-green-600 to-blue-600 text-white rounded-lg hover:from-green-700 hover:to-blue-700 disabled:opacity-50 disabled:cursor-not-allowed font-semibold transition-all"
                  >
                    {submitting ? "Sending..." : "Send Proposal"}
                  </button>
                  <button
                    onClick={() => setShowProposalModal(false)}
                    className="flex-1 px-4 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-semibold"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </MainLayout>
  );
}
