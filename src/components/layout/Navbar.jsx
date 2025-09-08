import { useState, useEffect, useRef } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCode,
  faBars,
  faBriefcase,
  faUser,
  faInfoCircle,
  faSignInAlt,
  faUserPlus,
  faSignOutAlt,
  faTimes,
} from "@fortawesome/free-solid-svg-icons";
import Button from "../ui/Button";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import api from "../../utils/api";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [userRole, setUserRole] = useState(null);
  const location = useLocation();
  const menuRef = useRef(null);
  const navigate = useNavigate();
  const { isAuthenticated, clearToken, token } = useAuth();

  // Fetch user role when authenticated
  useEffect(() => {
    const fetchUserRole = async () => {
      if (!isAuthenticated) {
        setUserRole(null);
        return;
      }
      try {
        const res = await api.apiFetch("/api/auth/me/", {
          method: "GET",
        });
        setUserRole(res.role || null);
      } catch (error) {
        console.log("Failed to fetch user role:", error);
        setUserRole(null);
        // If we get a 401 error, the API layer should handle token clearing
        // We don't need to do it manually here
      }
    };
    fetchUserRole();
  }, [isAuthenticated]);

  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    function handleClickOutside(event) {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    }
    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);

  // Navigation items based on user state
  const getNavigationItems = () => {
    if (!isAuthenticated) {
      // For non-authenticated users
      return {
        primary: {
          text: "Browse Jobs",
          link: "/all-jobs",
          description: "Explore available opportunities",
        },
      };
    }

    if (userRole === "client") {
      // For clients
      return {
        primary: {
          text: "Your Jobs",
          link: "/my-jobs",
          description: "Manage your job postings",
        },
        secondary: {
          text: "Proposals Overview",
          link: "/client/proposals-overview",
          description: "View all received proposals",
        },
      };
    }

    if (userRole === "freelancer") {
      // For freelancers
      return {
        primary: {
          text: "Your Proposals",
          link: "/proposals",
          description: "Track your submitted proposals",
        },
      };
    }

    // Fallback
    return {
      primary: {
        text: "Browse Jobs",
        link: "/all-jobs",
        description: "Explore opportunities",
      },
    };
  };

  const navItems = getNavigationItems();

  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    function handleClickOutside(event) {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    }
    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);

  return (
    <nav className="bg-gradient-to-r from-white via-blue-50 to-purple-50 backdrop-blur-sm border-b border-white/20 sticky top-0 z-50 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="group">
            <div className="flex items-center gap-3 cursor-pointer transition-all duration-300 group-hover:scale-105">
              <div className="relative">
                <FontAwesomeIcon
                  icon={faCode}
                  className="text-2xl bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent group-hover:from-purple-600 group-hover:to-pink-600 transition-all duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 opacity-20 blur-lg group-hover:opacity-30 transition-opacity duration-300"></div>
              </div>
              <span className="font-bold text-xl bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent group-hover:from-blue-600 group-hover:to-purple-600 transition-all duration-300">
                FreelanceHub
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <Link
              to={navItems.primary.link}
              className="relative text-gray-700 hover:text-transparent hover:bg-gradient-to-r hover:from-blue-600 hover:to-purple-600 hover:bg-clip-text transition-all duration-300 font-medium group"
              title={navItems.primary.description}
            >
              {navItems.primary.text}
              <span className="absolute inset-x-0 -bottom-1 h-0.5 bg-gradient-to-r from-blue-600 to-purple-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-center"></span>
            </Link>

            {/* Show additional navigation for authenticated users */}
            {isAuthenticated && (
              <>
                <Link
                  to="/all-jobs"
                  className="relative text-gray-700 hover:text-transparent hover:bg-gradient-to-r hover:from-blue-600 hover:to-purple-600 hover:bg-clip-text transition-all duration-300 font-medium group"
                >
                  All Jobs
                  <span className="absolute inset-x-0 -bottom-1 h-0.5 bg-gradient-to-r from-blue-600 to-purple-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-center"></span>
                </Link>
                <Link
                  to="/profile"
                  className="relative text-gray-700 hover:text-transparent hover:bg-gradient-to-r hover:from-blue-600 hover:to-purple-600 hover:bg-clip-text transition-all duration-300 font-medium group"
                >
                  Profile
                  <span className="absolute inset-x-0 -bottom-1 h-0.5 bg-gradient-to-r from-blue-600 to-purple-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-center"></span>
                </Link>
              </>
            )}

            {/* Show About for everyone */}
            <Link
              to="/about"
              className="relative text-gray-700 hover:text-transparent hover:bg-gradient-to-r hover:from-blue-600 hover:to-purple-600 hover:bg-clip-text transition-all duration-300 font-medium group"
            >
              About
              <span className="absolute inset-x-0 -bottom-1 h-0.5 bg-gradient-to-r from-blue-600 to-purple-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-center"></span>
            </Link>

            {/* Auth Buttons */}
            <div className="flex items-center gap-3 ml-4">
              {!isAuthenticated ? (
                <>
                  <Link to="/login">
                    <Button
                      variant="secondary"
                      className="px-6 py-2.5 bg-white/80 backdrop-blur-sm border border-gray-200 hover:border-blue-300 text-gray-700 hover:text-blue-600 transition-all duration-300 transform hover:scale-105 hover:shadow-md font-medium"
                    >
                      Login
                    </Button>
                  </Link>
                  <Link to="/signup">
                    <Button
                      variant="primary"
                      className="px-6 py-2.5 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white border-0 transition-all duration-300 transform hover:scale-105 hover:shadow-lg font-medium"
                    >
                      Sign Up
                    </Button>
                  </Link>
                </>
              ) : (
                <Button
                  variant="primary"
                  className="px-6 py-2.5 bg-gradient-to-r from-red-500 to-pink-500 hover:from-red-600 hover:to-pink-600 text-white border-0 transition-all duration-300 transform hover:scale-105 hover:shadow-lg font-medium"
                  onClick={() => {
                    clearToken();
                    setIsOpen(false);
                    setUserRole(null);
                    navigate("/", { replace: true });
                  }}
                >
                  Log Out
                </Button>
              )}
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="relative p-2 text-gray-700 hover:text-blue-600 focus:outline-none transition-all duration-300 group"
            >
              <FontAwesomeIcon
                icon={isOpen ? faTimes : faBars}
                className={`text-xl transition-all duration-300 ${
                  isOpen
                    ? "rotate-90 text-blue-600"
                    : "group-hover:text-blue-600"
                }`}
              />
              <div className="absolute inset-0 bg-blue-100 rounded-lg opacity-0 group-hover:opacity-50 transition-opacity duration-300"></div>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div
          ref={menuRef}
          className="md:hidden absolute top-full left-0 right-0 bg-white/95 backdrop-blur-lg border-t border-white/20 shadow-2xl transform transition-all duration-300 ease-out animate-in slide-in-from-top-1"
        >
          <div className="px-6 py-6 space-y-4">
            <Link
              to={navItems.primary.link}
              className="flex items-center gap-3 text-gray-700 hover:text-blue-600 transition-all duration-300 py-3 px-4 rounded-xl hover:bg-blue-50 font-medium"
            >
              <FontAwesomeIcon icon={faBriefcase} className="text-sm" />
              {navItems.primary.text}
            </Link>

            {/* Show additional navigation for authenticated users */}
            {isAuthenticated && (
              <>
                <Link
                  to="/all-jobs"
                  className="flex items-center gap-3 text-gray-700 hover:text-blue-600 transition-all duration-300 py-3 px-4 rounded-xl hover:bg-blue-50 font-medium"
                >
                  <FontAwesomeIcon icon={faBriefcase} className="text-sm" />
                  All Jobs
                </Link>
                <Link
                  to="/profile"
                  className="flex items-center gap-3 text-gray-700 hover:text-blue-600 transition-all duration-300 py-3 px-4 rounded-xl hover:bg-blue-50 font-medium"
                >
                  <FontAwesomeIcon icon={faUser} className="text-sm" />
                  Profile
                </Link>
              </>
            )}

            <Link
              to="/about"
              className="flex items-center gap-3 text-gray-700 hover:text-blue-600 transition-all duration-300 py-3 px-4 rounded-xl hover:bg-blue-50 font-medium"
            >
              <FontAwesomeIcon icon={faInfoCircle} className="text-sm" />
              About
            </Link>

            {/* Mobile Auth Buttons */}
            <div className="pt-4 space-y-3 border-t border-gray-200">
              {!isAuthenticated ? (
                <>
                  <Link to="/login" className="block">
                    <Button
                      variant="secondary"
                      className="w-full py-3 bg-white/80 backdrop-blur-sm border border-gray-200 text-gray-700 hover:border-blue-300 hover:text-blue-600 transition-all duration-300 font-medium rounded-xl flex items-center justify-center gap-2"
                    >
                      <FontAwesomeIcon icon={faSignInAlt} className="text-sm" />
                      Login
                    </Button>
                  </Link>
                  <Link to="/signup" className="block">
                    <Button
                      variant="primary"
                      className="w-full py-3 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white border-0 transition-all duration-300 font-medium rounded-xl shadow-lg flex items-center justify-center gap-2"
                    >
                      <FontAwesomeIcon icon={faUserPlus} className="text-sm" />
                      Sign Up
                    </Button>
                  </Link>
                </>
              ) : (
                <Button
                  variant="primary"
                  className="w-full py-3 bg-gradient-to-r from-red-500 to-pink-500 hover:from-red-600 hover:to-pink-600 text-white border-0 transition-all duration-300 font-medium rounded-xl shadow-lg flex items-center justify-center gap-2"
                  onClick={() => {
                    clearToken();
                    setIsOpen(false);
                    setUserRole(null);
                    navigate("/", { replace: true });
                  }}
                >
                  <FontAwesomeIcon icon={faSignOutAlt} className="text-sm" />
                  Log Out
                </Button>
              )}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
