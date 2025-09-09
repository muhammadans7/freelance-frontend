import { useState } from "react";
import { Link } from "react-router-dom";
import MainLayout from "../../components/layout/MainLayout";

export default function AllFreelancers() {
  const [freelancers] = useState([
    {
      id: 1,
      fullName: "Alice Johnson",
      bio: "Expert frontend developer with 5 years of experience in React and Tailwind.",
      hourlyRate: 40,
      skills: ["React", "Tailwind CSS", "JavaScript", "TypeScript"],
      rating: 4.9,
      completedProjects: 127,
    },
    {
      id: 2,
      fullName: "Bob Smith",
      bio: "Backend developer specializing in Django and Node.js APIs.",
      hourlyRate: 50,
      skills: ["Django", "Node.js", "Python", "PostgreSQL"],
      rating: 4.8,
      completedProjects: 89,
    },
    {
      id: 3,
      fullName: "Clara Lee",
      bio: "Fullstack developer focusing on React, Django, and deployment solutions.",
      hourlyRate: 60,
      skills: ["React", "Django", "AWS", "Docker"],
      rating: 5.0,
      completedProjects: 156,
    },
  ]);

  return (
    <MainLayout>
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
        {/* Hero Section */}
        <section className="relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600"></div>
          <div className="absolute inset-0 bg-black/10"></div>
          <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full -translate-y-48 translate-x-48"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/5 rounded-full translate-y-32 -translate-x-32"></div>

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
            <div className="text-center text-white">
              <div className="inline-flex items-center px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full border border-white/30 mb-8">
                <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse mr-2"></div>
                <span className="text-sm font-medium">
                  Top-rated talent available now
                </span>
              </div>

              <h1 className="text-4xl md:text-6xl font-bold mb-6">
                Hire World-Class
                <span className="block bg-gradient-to-r from-yellow-300 to-orange-300 bg-clip-text text-transparent">
                  Freelancers
                </span>
              </h1>

              <p className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto leading-relaxed">
                Connect with pre-vetted professionals who deliver exceptional
                results. From web development to design, find the perfect match
                for your project.
              </p>

              <div className="flex items-center justify-center gap-6 mt-8">
                <div className="flex items-center gap-1 text-yellow-300">
                  {[...Array(5)].map((_, i) => (
                    <svg
                      key={i}
                      className="w-4 h-4 fill-current"
                      viewBox="0 0 24 24"
                    >
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                    </svg>
                  ))}
                  <span className="text-white/80 text-sm ml-2">
                    4.9/5 average rating
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Search and Filters */}
        <section className="py-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-white/60 backdrop-blur-xl rounded-2xl border border-white/20 p-6">
              <div className="grid md:grid-cols-4 gap-4">
                <div className="md:col-span-2">
                  <div className="relative">
                    <svg
                      className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                      />
                    </svg>
                    <input
                      type="text"
                      placeholder="Search freelancers by skills, name, or expertise..."
                      className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                </div>
                <select className="px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                  <option>All Skills</option>
                  <option>React</option>
                  <option>Django</option>
                  <option>Node.js</option>
                  <option>Python</option>
                </select>
                <select className="px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                  <option>Budget Range</option>
                  <option>$20-40/hr</option>
                  <option>$40-60/hr</option>
                  <option>$60+/hr</option>
                </select>
              </div>
            </div>
          </div>
        </section>

        {/* Freelancers Grid */}
        <section className="pb-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">
                  Available Freelancers
                </h2>
                <p className="text-gray-600 mt-1">
                  {freelancers.length} talented professionals ready to work
                </p>
              </div>
              <div className="flex items-center space-x-2 text-sm text-gray-500">
                <span>Sort by:</span>
                <select className="border border-gray-200 rounded-lg px-3 py-1 focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                  <option>Highest Rated</option>
                  <option>Most Recent</option>
                  <option>Lowest Rate</option>
                  <option>Highest Rate</option>
                </select>
              </div>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {freelancers.map((freelancer) => (
                <div
                  key={freelancer.id}
                  className="group bg-white/60 backdrop-blur-xl shadow-xl rounded-2xl border border-white/20 hover:shadow-2xl transition-all duration-300 flex flex-col h-full transform hover:scale-[1.02] hover:-translate-y-1"
                >
                  <div className="p-8 flex-1 flex flex-col">
                    {/* Profile Header */}
                    <div className="flex items-start space-x-4 mb-6">
                      <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-500 rounded-2xl flex items-center justify-center text-white font-bold text-xl">
                        {freelancer.fullName
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </div>
                      <div className="flex-1">
                        <h3 className="text-xl font-bold text-gray-900 group-hover:bg-gradient-to-r group-hover:from-blue-600 group-hover:to-purple-600 group-hover:bg-clip-text group-hover:text-transparent transition-all duration-300">
                          {freelancer.fullName}
                        </h3>
                        <div className="flex items-center space-x-2 mt-1">
                          <div className="flex items-center">
                            {[...Array(5)].map((_, i) => (
                              <svg
                                key={i}
                                className={`w-4 h-4 ${
                                  i < Math.floor(freelancer.rating)
                                    ? "text-yellow-400"
                                    : "text-gray-200"
                                }`}
                                fill="currentColor"
                                viewBox="0 0 24 24"
                              >
                                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                              </svg>
                            ))}
                          </div>
                          <span className="text-sm font-medium text-gray-600">
                            {freelancer.rating} • {freelancer.completedProjects}{" "}
                            projects
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Bio */}
                    <p className="text-gray-600 mb-6 flex-1 leading-relaxed">
                      {freelancer.bio}
                    </p>

                    {/* Skills */}
                    <div className="mb-6">
                      <div className="flex flex-wrap gap-2">
                        {freelancer.skills.map((skill, index) => (
                          <span
                            key={index}
                            className="px-3 py-1 bg-blue-100 text-blue-800 text-sm rounded-full font-medium"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Rate and CTA */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <div className="w-8 h-8 bg-emerald-100 rounded-lg flex items-center justify-center">
                          <svg
                            className="w-4 h-4 text-emerald-600"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1"
                            />
                          </svg>
                        </div>
                        <span className="font-bold text-emerald-700 text-lg">
                          ${freelancer.hourlyRate}/hr
                        </span>
                      </div>
                      <Link
                        to={`/freelancer/${freelancer.id}`}
                        className="px-6 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-200 font-medium group-hover:shadow-lg"
                      >
                        View Profile
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Load More */}
            <div className="text-center mt-12">
              <button className="px-8 py-3 bg-white/60 backdrop-blur-xl border border-white/20 rounded-lg hover:bg-white/80 transition-colors font-medium text-gray-700">
                Load More Freelancers
              </button>
            </div>
          </div>
        </section>
      </div>
    </MainLayout>
  );
}
