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
    <section className="bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 grid lg:grid-cols-2 gap-10 items-center">
        <div>
          <h1 className="text-4xl lg:text-5xl font-extrabold text-secondary leading-tight">
            Find the right talent for your next project
          </h1>
          <p className="mt-4 text-text-secondary text-lg">
            Hire vetted freelancers or discover local gigs in minutes. Simple,
            fast, and built for results.
          </p>
          <div className="mt-6 flex gap-3">
            {isAuthenticated &&
              userRole &&
              userRole.toLowerCase() === "client" && (
                <Link to="/freelancers">
                  <Button variant="primary" text="Find Talent" />
                </Link>
              )}
            {isAuthenticated &&
              userRole &&
              userRole.toLowerCase() === "freelancer" && (
                <Link to="/all-jobs">
                  <Button variant="secondary" text="Find Work" />
                </Link>
              )}
          </div>
          <div className="mt-8">
            <div className="flex items-stretch bg-white border border-gray-300 rounded-xl overflow-hidden">
              <div className="px-3 flex items-center">
                <FontAwesomeIcon
                  icon={faMagnifyingGlass}
                  className="text-text-secondary"
                />
              </div>
              <input
                onChange={(e) => onSearch?.(e.target.value)}
                placeholder="Try: React developer, UI designer, Django"
                className="flex-1 px-3 py-3 focus:outline-none"
              />
              <Button
                variant="primary"
                text="Search"
                className="rounded-none rounded-r-xl"
              />
            </div>
          </div>
        </div>
        <div className="h-72 lg:h-[450px] bg-background rounded-2xl shadow-inner overflow-hidden">
          <img
            src={heroImage}
            alt="FreelanceHub hero"
            className="w-full  object-cover h-[450px]"
          />
        </div>
      </div>
    </section>
  );
}
