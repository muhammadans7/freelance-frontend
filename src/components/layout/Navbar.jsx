import { useState, useEffect, useRef } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCode, faBars } from "@fortawesome/free-solid-svg-icons";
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
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/">
            <div className="flex items-center gap-2 cursor-pointer">
              <FontAwesomeIcon icon={faCode} className="text-primary text-xl" />
              <span className="font-bold text-primary text-lg">
                FreelanceHub
              </span>
            </div>
          </Link>

          <div className="hidden md:flex items-center gap-6">
            <Link
              to={navItems.primary.link}
              className="text-text-primary hover:text-primary transition"
              title={navItems.primary.description}
            >
              {navItems.primary.text}
            </Link>

            {/* Show additional navigation for authenticated users */}
            {isAuthenticated && (
              <>
                <Link
                  to="/all-jobs"
                  className="text-text-primary hover:text-primary transition"
                >
                  All Jobs
                </Link>
                <Link
                  to="/profile"
                  className="text-text-primary hover:text-primary transition"
                >
                  Profile
                </Link>
              </>
            )}

            {/* Show About for everyone */}
            <Link
              to="/about"
              className="text-text-primary hover:text-primary transition"
            >
              About
            </Link>

            {!isAuthenticated ? (
              <>
                <Link to="/login">
                  <Button variant="secondary" className="px-3 py-1">
                    Login
                  </Button>
                </Link>
                <Link to="/signup">
                  <Button variant="primary" className="px-3 py-1">
                    Sign Up
                  </Button>
                </Link>
              </>
            ) : (
              <Button
                variant="primary"
                className="px-3 py-1"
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

          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-text-primary hover:text-primary focus:outline-none"
            >
              <FontAwesomeIcon icon={faBars} className="text-xl" />
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div ref={menuRef} className="md:hidden bg-white shadow-md">
          <div className="px-4 pt-4 pb-2 space-y-2">
            <Link
              to={navItems.primary.link}
              className="block text-text-primary hover:text-primary transition py-2"
            >
              {navItems.primary.text}
            </Link>

            {/* Show additional navigation for authenticated users */}
            {isAuthenticated && (
              <>
                <Link
                  to="/all-jobs"
                  className="block text-text-primary hover:text-primary transition py-2"
                >
                  All Jobs
                </Link>
                <Link
                  to="/profile"
                  className="block text-text-primary hover:text-primary transition py-2"
                >
                  Profile
                </Link>
              </>
            )}

            <Link
              to="/about"
              className="block text-text-primary hover:text-primary transition py-2"
            >
              About
            </Link>

            {!isAuthenticated ? (
              <>
                <Link to="/login">
                  <Button variant="secondary" className="w-full my-2">
                    Login
                  </Button>
                </Link>
                <Link to="/signup">
                  <Button variant="primary" className="w-full my-1">
                    Sign Up
                  </Button>
                </Link>
              </>
            ) : (
              <Button
                variant="primary"
                className="w-full my-2"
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
      )}
    </nav>
  );
}
