import Button from "../ui/Button";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMagnifyingGlass } from "@fortawesome/free-solid-svg-icons";
import heroImage from "../../assets/hero1.jpg";
import { useState, useEffect } from "react";
import api from "../../utils/api";

export default function Hero({ onSearch }) {
  const [userRole, setUserRole] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const fetchUserRole = async () => {
      try {
        const token = api.getToken();
        if (token) {
          setIsAuthenticated(true);
          const res = await api.apiFetch("/api/auth/me/", { method: "GET" });
          setUserRole(res.role || null);
        }
      } catch (err) {
        // User not authenticated or error fetching role
        setIsAuthenticated(false);
        setUserRole(null);
      }
    };

    fetchUserRole();
  }, []);

  return (
    <section className="relative bg-gradient-to-br from-slate-50 via-white to-blue-50 overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-400/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-400/10 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28 grid lg:grid-cols-2 gap-12 items-center">
        <div className="text-center lg:text-left">
          <div className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-blue-50 to-purple-50 border border-blue-200 rounded-full mb-6">
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-sm font-medium text-blue-700">
                Trusted by 50,000+ professionals
              </span>
            </div>
          </div>

          <h1 className="text-4xl lg:text-6xl font-extrabold leading-tight mb-6">
            <span className="bg-gradient-to-r from-gray-900 via-blue-900 to-gray-900 bg-clip-text text-transparent">
              Find the Perfect
            </span>
            <span className="block bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Talent Match
            </span>
          </h1>

          <p className="text-lg lg:text-xl text-gray-600 mb-8 leading-relaxed max-w-xl mx-auto lg:mx-0">
            Connect with vetted freelancers and discover amazing opportunities.
            Your next big project or career milestone is just a click away.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            {isAuthenticated &&
              userRole &&
              userRole.toLowerCase() === "client" && (
                <Link
                  to="/freelancers"
                  className="px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
                >
                  Find Top Talent
                </Link>
              )}
            {isAuthenticated &&
              userRole &&
              userRole.toLowerCase() === "freelancer" && (
                <Link
                  to="/all-jobs"
                  className="px-8 py-4 border-2 border-gray-300 text-gray-700 hover:border-blue-500 hover:text-blue-600 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105"
                >
                  Discover Jobs
                </Link>
              )}
          </div>

          {/* Enhanced Search Bar */}
          <div className="mt-10">
            <div className="relative max-w-lg mx-auto lg:mx-0">
              <div className="flex items-center bg-white/80 backdrop-blur-sm border-2 border-gray-200 hover:border-blue-300 focus-within:border-blue-500 rounded-xl shadow-lg transition-all duration-300">
                <div className="px-4 flex items-center">
                  <FontAwesomeIcon
                    icon={faMagnifyingGlass}
                    className="text-gray-400 w-5 h-5"
                  />
                </div>
                <input
                  onChange={(e) => onSearch?.(e.target.value)}
                  placeholder="Search for jobs, skills, or companies..."
                  className="flex-1 px-4 py-4 bg-transparent focus:outline-none text-gray-700 placeholder-gray-400"
                />
                <button className="px-6 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-r-xl hover:from-blue-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-105">
                  Search
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Enhanced Image Section */}
        <div className="relative">
          <div className="relative z-10">
            <img
              src={heroImage}
              alt="Freelance professionals collaborating"
              className="w-full h-auto rounded-2xl shadow-2xl transform hover:scale-105 transition-transform duration-500"
            />
            {/* Floating stats cards */}
            <div className="absolute -top-6 -left-6 bg-white/90 backdrop-blur-sm rounded-xl p-4 shadow-lg border border-white/20">
              <div className="flex items-center space-x-3">
                <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                <div>
                  <div className="text-sm font-semibold text-gray-900">
                    50K+ Jobs
                  </div>
                  <div className="text-xs text-gray-500">Posted this month</div>
                </div>
              </div>
            </div>

            <div className="absolute -bottom-6 -right-6 bg-white/90 backdrop-blur-sm rounded-xl p-4 shadow-lg border border-white/20">
              <div className="flex items-center space-x-3">
                <div className="w-3 h-3 bg-blue-500 rounded-full animate-pulse"></div>
                <div>
                  <div className="text-sm font-semibold text-gray-900">
                    98% Success
                  </div>
                  <div className="text-xs text-gray-500">
                    Project completion
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
