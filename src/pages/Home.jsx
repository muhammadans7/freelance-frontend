import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Hero from "../components/home/Hero";
import TrustedBar from "../components/home/TrustedBar";
import CategoryPill from "../components/home/CategoryPill";
import ServiceCard from "../components/home/ServiceCard";
import Footer from "../components/layout/Footer";
import api from "../utils/api";

export default function Home() {
  const [query, setQuery] = useState("");
  const [activeCat, setActiveCat] = useState("All");
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const categories = ["All", "Development", "Design", "Writing", "Marketing"];

  // Limit for "All" category when not showing all jobs
  const JOBS_LIMIT = 4;

  useEffect(() => {
    fetchJobsByCategory(activeCat);
  }, [activeCat]);

  const fetchJobsByCategory = async (category) => {
    setLoading(true);
    setError("");
    try {
      const categoryParam = category.toLowerCase();
      const response = await api.apiFetch(
        `/api/all-jobs/?category=${categoryParam}`,
        {
          method: "GET",
        }
      );
      setJobs(response.jobs || []);
    } catch (err) {
      console.error("Error fetching jobs:", err);
      setError("Unable to load jobs. Please try again later.");
      setJobs([]);
    } finally {
      setLoading(false);
    }
  };

  const handleCategoryChange = (category) => {
    setActiveCat(category);
  };

  const filteredJobs = jobs.filter(
    (job) =>
      job.title.toLowerCase().includes(query.toLowerCase()) ||
      job.description.toLowerCase().includes(query.toLowerCase())
  );

  // Apply limit for "All" category
  const displayedJobs =
    activeCat === "All" ? filteredJobs.slice(0, JOBS_LIMIT) : filteredJobs;

  const hasMoreJobs = activeCat === "All" && filteredJobs.length > JOBS_LIMIT;

  return (
    <div className="bg-background min-h-screen">
      <Hero onSearch={setQuery} />
      <TrustedBar />
      <section className="bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex items-center justify-between flex-wrap gap-3">
            <h2 className="text-2xl font-bold text-text-primary">
              Explore categories
            </h2>
            <div className="flex gap-2 flex-wrap">
              {categories.map((c) => (
                <CategoryPill
                  key={c}
                  label={c}
                  active={activeCat === c}
                  onClick={() => handleCategoryChange(c)}
                />
              ))}
            </div>
          </div>
          <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {loading ? (
              <div className="col-span-full text-center py-8 text-green-600">
                Loading jobs...
              </div>
            ) : error ? (
              <div className="col-span-full text-center py-8 text-red-500">
                {error}
              </div>
            ) : displayedJobs.length === 0 ? (
              <div className="col-span-full text-center py-8 text-gray-500">
                No jobs found for "{activeCat}" category
              </div>
            ) : (
              displayedJobs.map((job) => (
                <div
                  key={job.id}
                  className="bg-white rounded-2xl shadow-md p-6 flex flex-col"
                >
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-xl bg-green-100 flex items-center justify-center">
                      <span className="text-green-600 font-semibold">
                        {job.category
                          ? job.category.charAt(0).toUpperCase()
                          : "J"}
                      </span>
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-text-primary">
                        {job.title}
                      </h3>
                      <p className="text-sm text-text-secondary">
                        {job.category || "General"}
                      </p>
                    </div>
                  </div>
                  <div className="mt-4 text-sm text-text-secondary">
                    <p className="line-clamp-2">{job.description}</p>
                    {job.budget && (
                      <p className="mt-2 text-green-600 font-semibold">
                        Budget: ${job.budget}
                      </p>
                    )}
                    {job.deadline && (
                      <p className="text-gray-500">
                        Deadline: {new Date(job.deadline).toLocaleDateString()}
                      </p>
                    )}
                  </div>
                  <Link
                    to={`/job/${job.id}`}
                    className="mt-6 w-full px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg text-center transition"
                  >
                    View Details
                  </Link>
                </div>
              ))
            )}
          </div>

          {/* View More Button for "All" category */}
          {hasMoreJobs && (
            <div className="mt-8 text-center">
              <Link
                to="/all-jobs"
                className="inline-block px-6 py-3 bg-green-600 hover:bg-green-700 text-white rounded-lg font-semibold transition-colors duration-200"
              >
                View More Jobs
              </Link>
            </div>
          )}
        </div>
      </section>
      <section className="bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-center">
          <h3 className="text-2xl font-bold text-text-primary">
            Ready to start?
          </h3>
          <p className="text-text-secondary mt-2">
            Post a job or create your freelancer profile in minutes.
          </p>
          <div className="mt-6 flex gap-3 justify-center">
            <Link
              to="/jobs"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="px-5 py-3 bg-primary hover:bg-primary-hover text-white rounded-lg"
            >
              Post a Job
            </Link>

            <Link
              to="/profile"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="px-5 py-3 border border-secondary text-secondary hover:bg-secondary hover:text-white rounded-lg"
            >
              Create Profile
            </Link>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}
