import { useState, useEffect, useRef } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCode, faBars } from "@fortawesome/free-solid-svg-icons";
import Button from "../ui/Button";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const menuRef = useRef(null);
  const navigate = useNavigate();
  const { isAuthenticated, clearToken, token } = useAuth();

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
              to="/all-jobs"
              className="text-text-primary hover:text-primary transition"
            >
              Browse Jobs
            </Link>
            <Link
              to="/profile"
              className="text-text-primary hover:text-primary transition"
            >
              Profile
            </Link>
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
                  const hadToken = !!token;
                  clearToken();
                  setIsOpen(false);
                  navigate("/");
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
              to="/find-work"
              className="block text-text-primary hover:text-primary transition"
            >
              Find Work
            </Link>
            <Link
              to="/hire-talent"
              className="block text-text-primary hover:text-primary transition"
            >
              Hire Talent
            </Link>
            <Link
              to="/about"
              className="block text-text-primary hover:text-primary transition"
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
                  const hadToken = !!token;
                  clearToken();
                  setIsOpen(false);
                  navigate("/");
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
