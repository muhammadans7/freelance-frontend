import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Hero from "../components/home/Hero";
import TrustedBar from "../components/home/TrustedBar";
import CategoryPill from "../components/home/CategoryPill";
import ServiceCard from "../components/home/ServiceCard";
import Footer from "../components/layout/Footer";
import api from "../utils/api";

export default function Home() {
  const [activeCat, setActiveCat] = useState("All");
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [categoryLoading, setCategoryLoading] = useState(false);
  const [error, setError] = useState("");
  const [user, setUser] = useState(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const categories = ["All", "Development", "Design", "Writing", "Marketing"];

  // Limit for "All" category when not showing all jobs
  const JOBS_LIMIT = 4;

  useEffect(() => {
    fetchJobsByCategory(activeCat);
    checkUserAuthentication();
  }, [activeCat]);

  const checkUserAuthentication = async () => {
    try {
      // Only check authentication if there's actually a token
      const token = api.getToken();
      if (!token) {
        setUser(null);
        setIsLoggedIn(false);
        return;
      }

      const userRes = await api.apiFetch("/api/auth/me/", { method: "GET" });
      setUser(userRes);
      setIsLoggedIn(true);
    } catch (err) {
      // Handle authentication errors gracefully without redirecting
      console.log("Authentication check failed:", err);
      setUser(null);
      setIsLoggedIn(false);
      // Don't clear tokens here - let the API layer handle token management
    }
  };

  const fetchJobsByCategory = async (category) => {
    setCategoryLoading(true);
    setError("");

    // Add a small delay to make transition smoother
    setTimeout(async () => {
      try {
        const categoryParam = category.toLowerCase();
        // Use public API fetch for jobs since this endpoint doesn't require auth
        const response = await api.publicApiFetch(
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
        // Add another small delay before hiding loading state
        setTimeout(() => {
          setCategoryLoading(false);
          if (loading) setLoading(false);
        }, 100);
      }
    }, 80);
  };

  const handleCategoryChange = (category) => {
    setActiveCat(category);
  };

  // Apply limit for "All" category
  const displayedJobs = activeCat === "All" ? jobs.slice(0, JOBS_LIMIT) : jobs;

  const hasMoreJobs = activeCat === "All" && jobs.length > JOBS_LIMIT;

  return (
    <div className="bg-gradient-to-br from-slate-50 via-gray-50 to-blue-50 min-h-screen">
      <Hero />
      <TrustedBar />

      {/* Categories and Jobs Section */}
      <section className="bg-gradient-to-b from-white/80 to-transparent backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="flex items-center justify-between flex-wrap gap-6 mb-12">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold bg-gradient-to-r from-gray-900 via-blue-900 to-gray-900 bg-clip-text text-transparent">
                Explore Categories
              </h2>
              <p className="text-gray-600 mt-2">
                Find the perfect opportunity for your skills
              </p>
            </div>
            <div className="flex gap-3 flex-wrap">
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
          <div className="mt-8 relative">
            {/* Smooth transition container */}
            <div
              className={`grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 transition-all duration-300 ${
                categoryLoading
                  ? "opacity-50 transform scale-[0.98]"
                  : "opacity-100 transform scale-100"
              }`}
            >
              {loading ? (
                <div className="col-span-full text-center py-12">
                  <div className="inline-flex items-center space-x-2">
                    <div className="w-6 h-6 border-2 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
                    <span className="text-gray-600 font-medium">
                      Loading amazing opportunities...
                    </span>
                  </div>
                </div>
              ) : error ? (
                <div className="col-span-full text-center py-12">
                  <div className="bg-red-50 border border-red-200 rounded-lg p-6 max-w-md mx-auto">
                    <div className="text-red-600 font-medium">{error}</div>
                  </div>
                </div>
              ) : displayedJobs.length === 0 ? (
                <div className="col-span-full text-center py-12">
                  <div className="bg-gray-50 border border-gray-200 rounded-lg p-8 max-w-md mx-auto">
                    <div className="text-gray-500 text-lg font-medium mb-2">
                      No jobs found
                    </div>
                    <div className="text-gray-400">
                      Try selecting a different category
                    </div>
                  </div>
                </div>
              ) : (
                displayedJobs.map((job, index) => (
                  <div
                    key={job.id}
                    className="group bg-white/80 backdrop-blur-sm rounded-xl shadow-sm hover:shadow-xl border border-white/20 p-6 flex flex-col h-full transition-all duration-300 hover:scale-[1.02] hover:bg-white animate-fadeInUp"
                    style={{
                      animationDelay: `${index * 50}ms`,
                      animationFillMode: "both",
                    }}
                  >
                    <div className="flex items-center gap-3">
                      <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all duration-300">
                        <span className="text-white font-bold text-lg">
                          {job.category
                            ? job.category.charAt(0).toUpperCase()
                            : "J"}
                        </span>
                      </div>
                      <div className="flex-1">
                        <h3 className="text-lg font-semibold text-gray-900 group-hover:text-blue-900 transition-colors duration-300">
                          {job.title}
                        </h3>
                        <p className="text-sm text-gray-500 mt-1">
                          {job.category || "General"}
                        </p>
                      </div>
                    </div>
                    <div className="mt-4 text-sm text-gray-600 flex-1">
                      <p className="line-clamp-2 leading-relaxed">
                        {job.description}
                      </p>
                      <div className="mt-4 space-y-2">
                        {job.budget && (
                          <div className="flex items-center space-x-2">
                            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                            <p className="text-green-600 font-semibold">
                              Budget: ${job.budget}
                            </p>
                          </div>
                        )}
                        {job.deadline && (
                          <div className="flex items-center space-x-2">
                            <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                            <p className="text-gray-600">
                              Deadline:{" "}
                              {new Date(job.deadline).toLocaleDateString()}
                            </p>
                          </div>
                        )}
                      </div>
                    </div>
                    <Link
                      to={`/job/${job.id}`}
                      className="mt-6 w-full px-4 py-3 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white rounded-lg text-center font-medium transition-all duration-300 transform group-hover:scale-105 shadow-md hover:shadow-lg"
                    >
                      View Details
                    </Link>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* View More Button for "All" category */}
          {hasMoreJobs && (
            <div className="mt-12 text-center">
              <Link
                to="/all-jobs"
                className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
              >
                <span>Explore All Opportunities</span>
                <svg
                  className="ml-2 w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 7l5 5-5 5M6 12h12"
                  />
                </svg>
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* Enhanced CTA Section */}
      <section className="bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-700 relative overflow-hidden">
        {/* Background decorations */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-purple-500/20"></div>
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-white/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-white/10 rounded-full blur-3xl"></div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
          <h3 className="text-3xl lg:text-4xl font-bold text-white mb-6">
            Ready to Transform Your Career?
          </h3>
          <p className="text-blue-100 text-lg max-w-2xl mx-auto mb-10 leading-relaxed">
            Join thousands of professionals who've found success on our
            platform. Whether you're hiring talent or showcasing your skills,
            your journey starts here.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            {/* Show "Post a Job" button only for logged-in clients */}
            {isLoggedIn && user?.role === "client" && (
              <Link
                to="/jobs"
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                className="px-8 py-4 bg-white text-blue-600 hover:text-blue-700 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
              >
                Post Your First Job
              </Link>
            )}

            <Link
              to="/profile"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="px-8 py-4 border-2 border-white/30 text-white hover:bg-white/10 rounded-xl font-semibold backdrop-blur-sm transition-all duration-300 transform hover:scale-105"
            >
              Build Your Profile
            </Link>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}
