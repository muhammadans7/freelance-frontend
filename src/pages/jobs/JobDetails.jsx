import { useParams, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import MainLayout from "../../components/layout/MainLayout";
import api from "../../utils/api";

export default function JobDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [userRole, setUserRole] = useState(null);
  const [showProposalModal, setShowProposalModal] = useState(false);
  const [proposalData, setProposalData] = useState({
    cover_letter: "",
    proposed_rate: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [hasProposal, setHasProposal] = useState(false);

  useEffect(() => {
    const fetchJobDetails = async () => {
      try {
        // Get user role
        const userRes = await api.apiFetch("/api/auth/me/", { method: "GET" });
        setUserRole(userRes.role);

        // Get job details - we'll need to implement this endpoint or use existing one
        const jobRes = await api.apiFetch(`/api/jobs/${id}/`, {
          method: "GET",
        });
        setJob(jobRes);

        // Check if freelancer already has a proposal for this job
        if (userRes.role === "freelancer") {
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

    fetchJobDetails();
  }, [id]);

  const handleProposalSubmit = async () => {
    if (!proposalData.cover_letter.trim()) {
      alert("Please write a cover letter");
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
      alert("Proposal sent successfully!");
    } catch (err) {
      alert(err?.data?.message || "Failed to send proposal");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <MainLayout>
        <div className="max-w-3xl mx-auto py-10 px-4 text-center">
          Loading job details...
        </div>
      </MainLayout>
    );
  }

  if (error || !job) {
    return (
      <MainLayout>
        <div className="max-w-3xl mx-auto py-10 px-4 text-center text-red-500">
          {error || "Job not found"}
        </div>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <div className="max-w-3xl mx-auto py-10 px-4">
        <div className="bg-white rounded-xl shadow-md p-6 flex flex-col gap-4">
          <h2 className="text-2xl font-bold text-green-800">{job.title}</h2>
          <p className="text-gray-600">{job.description}</p>
          <p className="text-gray-500">
            Posted by: {job.client?.username || "N/A"}
          </p>
          <p className="text-green-700 font-semibold">Budget: ${job.budget}</p>
          <p className="text-gray-500">
            Deadline:{" "}
            {job.deadline ? new Date(job.deadline).toLocaleDateString() : "N/A"}
          </p>

          {userRole === "freelancer" && (
            <div className="mt-4">
              {hasProposal ? (
                <button
                  disabled
                  className="px-6 py-3 bg-gray-400 text-white rounded-lg cursor-not-allowed"
                >
                  Proposal Sent
                </button>
              ) : (
                <button
                  onClick={() => setShowProposalModal(true)}
                  className="px-6 py-3 bg-green-700 text-white rounded-lg hover:bg-green-800 transition"
                >
                  Send Proposal
                </button>
              )}
            </div>
          )}

          {userRole === "client" && (
            <div className="mt-4 text-gray-500">
              <p>
                This is your job posting. Freelancers can send proposals for
                this job.
              </p>
            </div>
          )}
        </div>

        {/* Proposal Modal */}
        {showProposalModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg p-6 w-full max-w-md mx-4">
              <h3 className="text-xl font-bold text-green-800 mb-4">
                Send Proposal
              </h3>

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
                    rows={4}
                    className="w-full p-3 border border-green-300 rounded focus:outline-none focus:ring-2 focus:ring-green-400"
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
                    className="w-full p-3 border border-green-300 rounded focus:outline-none focus:ring-2 focus:ring-green-400"
                    placeholder="Enter your proposed rate"
                  />
                </div>
              </div>

              <div className="flex gap-3 mt-6">
                <button
                  onClick={handleProposalSubmit}
                  disabled={submitting}
                  className="flex-1 px-4 py-2 bg-green-700 text-white rounded hover:bg-green-800 disabled:opacity-50"
                >
                  {submitting ? "Sending..." : "Send Proposal"}
                </button>
                <button
                  onClick={() => setShowProposalModal(false)}
                  className="flex-1 px-4 py-2 border border-gray-300 rounded hover:bg-gray-50"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </MainLayout>
  );
}
