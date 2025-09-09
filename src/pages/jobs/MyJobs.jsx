import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { toast } from "react-toastify";
import MainLayout from "../../components/layout/MainLayout";
import api from "../../utils/api";

export default function MyJobs() {
  const navigate = useNavigate();
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deleteModal, setDeleteModal] = useState({
    show: false,
    jobId: null,
    jobTitle: "",
  });

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const response = await api.apiFetch("/api/my-jobs/", {
          method: "GET",
        });
        setJobs(response.jobs || []);
      } catch (err) {
        console.error("Error fetching jobs:", err);
        // If backend returns 404 for "no jobs", treat it as an empty list
        if (err?.status === 404) {
          setJobs([]);
        } else {
          const errorMessage =
            err?.error ||
            err?.message ||
            err?.data?.error ||
            err?.data?.message ||
            "Unable to load jobs. Please try again later.";
          setError(errorMessage);
        }
      } finally {
        setLoading(false);
      }
    };
    fetchJobs();
  }, []);

  const openDeleteModal = (id, title) => {
    setDeleteModal({ show: true, jobId: id, jobTitle: title });
  };

  const closeDeleteModal = () => {
    setDeleteModal({ show: false, jobId: null, jobTitle: "" });
  };

  const handleDelete = async () => {
    try {
      await api.apiFetch(`/api/jobs/${deleteModal.jobId}/`, {
        method: "DELETE",
      });
      setJobs(jobs.filter((job) => job.id !== deleteModal.jobId));
      toast.success("Job deleted successfully!");
      closeDeleteModal();
    } catch (err) {
      console.error("Error deleting job:", err);
      const errorMessage =
        err?.error || err?.message || "Failed to delete job. Please try again.";
      toast.error(errorMessage);
      closeDeleteModal();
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
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(budget);
  };

  if (loading) {
    return (
      <MainLayout>
        <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 py-8">
          <div className="max-w-7xl mx-auto px-4">
            <div className="flex justify-center items-center h-64">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600"></div>
              <span className="ml-4 text-green-700 text-lg">
                Loading your jobs...
              </span>
            </div>
          </div>
        </div>
      </MainLayout>
    );
  }

  if (error) {
    return (
      <MainLayout>
        <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 py-8">
          <div className="max-w-7xl mx-auto px-4">
            <div className="flex flex-col justify-center items-center h-64">
              <div className="text-red-500 text-lg mb-4">{error}</div>
              <button
                onClick={() => window.location.reload()}
                className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
              >
                Try Again
              </button>
            </div>
          </div>
        </div>
      </MainLayout>
    );
  }

  if (jobs.length === 0) {
    return (
      <MainLayout>
        <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
          <div className="flex flex-col justify-center items-center h-screen">
            <div className="text-center max-w-md mx-auto px-6">
              <div className="w-24 h-24 bg-gradient-to-br from-blue-400 via-purple-500 to-indigo-600 rounded-3xl flex items-center justify-center mx-auto mb-8 transform rotate-12">
                <svg
                  className="w-12 h-12 text-white transform -rotate-12"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
              </div>
              <h2 className="text-2xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent mb-4">
                No Jobs Available
              </h2>
              <p className="text-gray-600 text-lg leading-relaxed">
                Great opportunities are on their way! Check back soon for new
                exciting projects.
              </p>
            </div>
          </div>
        </div>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 py-8">
        <div className="max-w-7xl mx-auto px-4">
          <div className="mb-8">
            <div className="flex justify-between items-center">
              <div>
                <h1 className="text-4xl font-bold text-gray-800">My Jobs</h1>
                <p className="text-gray-600 mt-2">
                  Manage your posted job listings
                </p>
              </div>
              <Link
                to="/jobs"
                className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-semibold"
              >
                + Post New Job
              </Link>
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {jobs.map((job) => (
              <div
                key={job.id}
                className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-200 overflow-hidden"
              >
                <div className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex-1">
                      <h2 className="text-xl font-bold text-gray-800 mb-2 line-clamp-2">
                        {job.title}
                      </h2>
                      <div className="inline-block px-3 py-1 bg-green-100 text-green-800 text-sm rounded-full capitalize">
                        {job.category}
                      </div>
                    </div>
                  </div>

                  <p className="text-gray-600 mb-4 line-clamp-3">
                    {job.description}
                  </p>

                  <div className="space-y-2 mb-4">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-500">Budget:</span>
                      <span className="font-semibold text-green-600">
                        {formatBudget(job.budget)}
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-500">Deadline:</span>
                      <span className="text-sm font-medium">
                        {formatDate(job.deadline)}
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-500">Posted:</span>
                      <span className="text-sm">
                        {formatDate(job.created_at)}
                      </span>
                    </div>
                  </div>

                  {job.skills_required && job.skills_required.length > 0 && (
                    <div className="mb-4">
                      <div className="flex flex-wrap gap-1">
                        {job.skills_required.slice(0, 3).map((skill, index) => (
                          <span
                            key={index}
                            className="inline-block px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded"
                          >
                            {skill}
                          </span>
                        ))}
                        {job.skills_required.length > 3 && (
                          <span className="inline-block px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded">
                            +{job.skills_required.length - 3} more
                          </span>
                        )}
                      </div>
                    </div>
                  )}

                  <div className="flex flex-col gap-2">
                    <div className="flex gap-2">
                      <Link
                        to={`/job/${job.id}`}
                        className="flex-1 px-4 py-2 text-center bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium"
                      >
                        View Details
                      </Link>
                      <Link
                        to={`/client/jobs/${job.id}/proposals`}
                        className="flex-1 px-4 py-2 text-center bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors text-sm font-medium"
                      >
                        View Proposals
                      </Link>
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => navigate(`/jobs/update/${job.id}`)}
                        className="flex-1 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm font-medium"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => openDeleteModal(job.id, job.title)}
                        className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors text-sm font-medium"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      {deleteModal.show && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full mx-4 transform transition-all">
            <div className="p-6">
              <div className="flex items-center justify-center w-16 h-16 mx-auto mb-4 bg-red-100 rounded-full">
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
                    d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.732-.833-2.5 0L4.314 16.5c-.77.833.192 2.5 1.732 2.5z"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 text-center mb-2">
                Delete Job Posting
              </h3>
              <p className="text-gray-600 text-center mb-4">
                Are you sure you want to delete "{deleteModal.jobTitle}"? This
                action cannot be undone.
              </p>
              <div className="flex space-x-3">
                <button
                  onClick={closeDeleteModal}
                  className="flex-1 px-4 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium"
                >
                  Cancel
                </button>
                <button
                  onClick={handleDelete}
                  className="flex-1 px-4 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors font-medium"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </MainLayout>
  );
}
