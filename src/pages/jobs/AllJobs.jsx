import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import MainLayout from "../../components/layout/MainLayout";
import api from "../../utils/api";

export default function AllJobs() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const response = await api.apiFetch("/api/all-jobs/", {
          method: "GET",
        });
        setJobs(response.jobs || []);
      } catch (err) {
        console.error("Error fetching jobs:", err);
        setError("Unable to load jobs. Please try again later.");
      } finally {
        setLoading(false);
      }
    };
    fetchJobs();
  }, []);

  if (loading)
    return (
      <MainLayout>
        <div className="flex justify-center items-center h-screen text-green-700 text-lg">
          Loading jobs...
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

  if (jobs.length === 0) {
    return (
      <MainLayout>
        <div className="flex flex-col justify-center items-center h-screen text-green-700 text-lg">
          No jobs available at the moment
        </div>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <div className="max-w-6xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-green-800 mb-6">
          Available Jobs
        </h1>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {jobs.map((job, index) => (
            <div
              key={job.id || index}
              className="bg-white shadow-md rounded-lg border border-green-200 hover:shadow-lg transition flex flex-col h-full"
            >
              <div className="p-6 flex-1 flex flex-col">
                <h2 className="text-xl font-semibold text-green-800 mb-2">
                  {job.title}
                </h2>
                <p className="text-gray-600 mb-4 flex-1 line-clamp-3">
                  {job.description}
                </p>

                <div className="space-y-2 mb-4">
                  {job.budget && (
                    <p className="text-sm text-green-600 font-semibold">
                      Budget: ${job.budget}
                    </p>
                  )}
                  {job.deadline && (
                    <p className="text-sm text-gray-500">
                      Deadline: {new Date(job.deadline).toLocaleDateString()}
                    </p>
                  )}
                  {job.category && (
                    <span className="inline-block px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full">
                      {job.category}
                    </span>
                  )}
                </div>

                <Link
                  to={`/job/${job.id}`}
                  className="px-4 py-2 bg-green-700 text-white rounded-lg hover:bg-green-800 transition inline-block text-center mt-auto"
                >
                  View Details
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </MainLayout>
  );
}
