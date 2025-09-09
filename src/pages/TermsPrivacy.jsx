import MainLayout from "../components/layout/MainLayout";

export default function TermsPrivacy() {
  return (
    <MainLayout>
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
        {/* Hero Section */}
        <section className="relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600"></div>
          <div className="absolute inset-0 bg-black/10"></div>
          <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full -translate-y-48 translate-x-48"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/5 rounded-full translate-y-32 -translate-x-32"></div>

          <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
            <div className="text-center text-white">
              <div className="inline-flex items-center px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full border border-white/30 mb-8">
                <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse mr-2"></div>
                <span className="text-sm font-medium">Legal Information</span>
              </div>

              <h1 className="text-4xl md:text-6xl font-bold mb-6">
                Terms of Service &
                <span className="block bg-gradient-to-r from-yellow-300 to-orange-300 bg-clip-text text-transparent">
                  Privacy Policy
                </span>
              </h1>

              <p className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto leading-relaxed">
                Your trust is our foundation. Learn how we protect your data and
                what we expect from our community.
              </p>
            </div>
          </div>
        </section>

        {/* Content Section */}
        <section className="py-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Quick Navigation */}
            <div className="bg-white/60 backdrop-blur-xl rounded-2xl border border-white/20 p-6 mb-12">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Quick Navigation
              </h3>
              <div className="grid md:grid-cols-2 gap-4">
                <a
                  href="#terms"
                  className="flex items-center p-3 bg-white/50 rounded-lg hover:bg-white/70 transition-colors group"
                >
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center mr-3 group-hover:bg-blue-200 transition-colors">
                    <svg
                      className="w-5 h-5 text-blue-600"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                      />
                    </svg>
                  </div>
                  <span className="font-medium text-gray-900">
                    Terms of Service
                  </span>
                </a>
                <a
                  href="#privacy"
                  className="flex items-center p-3 bg-white/50 rounded-lg hover:bg-white/70 transition-colors group"
                >
                  <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center mr-3 group-hover:bg-purple-200 transition-colors">
                    <svg
                      className="w-5 h-5 text-purple-600"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                      />
                    </svg>
                  </div>
                  <span className="font-medium text-gray-900">
                    Privacy Policy
                  </span>
                </a>
              </div>
            </div>

            {/* Terms of Service */}
            <section id="terms" className="mb-16">
              <div className="bg-white/60 backdrop-blur-xl rounded-2xl border border-white/20 p-8">
                <div className="flex items-center mb-6">
                  <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mr-4">
                    <svg
                      className="w-6 h-6 text-blue-600"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                      />
                    </svg>
                  </div>
                  <h2 className="text-3xl font-bold text-gray-900">
                    Terms of Service
                  </h2>
                </div>

                <div className="space-y-6 text-gray-700">
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-3">
                      1. Platform Overview
                    </h3>
                    <p className="leading-relaxed">
                      FreelanceHub is a professional platform connecting
                      businesses with talented freelancers. By using our
                      services, you agree to maintain the highest standards of
                      professionalism and integrity.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-3">
                      2. User Responsibilities
                    </h3>
                    <ul className="space-y-2 leading-relaxed">
                      <li className="flex items-start">
                        <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                        Provide accurate and truthful information in your
                        profile and project listings
                      </li>
                      <li className="flex items-start">
                        <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                        Communicate professionally and respectfully with all
                        platform users
                      </li>
                      <li className="flex items-start">
                        <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                        Complete projects according to agreed specifications and
                        deadlines
                      </li>
                      <li className="flex items-start">
                        <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                        Respect intellectual property rights and confidentiality
                        agreements
                      </li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-3">
                      3. Payment Terms
                    </h3>
                    <p className="leading-relaxed">
                      All payments are processed securely through our platform.
                      Freelancers receive payment upon successful project
                      completion and client approval. Dispute resolution is
                      available for all transactions.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-3">
                      4. Quality Standards
                    </h3>
                    <p className="leading-relaxed">
                      We maintain high-quality standards across all projects.
                      Users who consistently deliver exceptional work and
                      maintain positive relationships will receive priority
                      placement and enhanced visibility.
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* Privacy Policy */}
            <section id="privacy">
              <div className="bg-white/60 backdrop-blur-xl rounded-2xl border border-white/20 p-8">
                <div className="flex items-center mb-6">
                  <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center mr-4">
                    <svg
                      className="w-6 h-6 text-purple-600"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                      />
                    </svg>
                  </div>
                  <h2 className="text-3xl font-bold text-gray-900">
                    Privacy Policy
                  </h2>
                </div>

                <div className="space-y-6 text-gray-700">
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-3">
                      Data Collection
                    </h3>
                    <p className="leading-relaxed">
                      We collect only the information necessary to provide
                      excellent service: your profile details, project history,
                      and communication preferences. Your data is encrypted and
                      stored securely.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-3">
                      How We Use Your Information
                    </h3>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="bg-white/50 rounded-lg p-4">
                        <div className="flex items-center mb-2">
                          <svg
                            className="w-5 h-5 text-green-600 mr-2"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M5 13l4 4L19 7"
                            />
                          </svg>
                          <span className="font-medium">
                            Service Improvement
                          </span>
                        </div>
                        <p className="text-sm text-gray-600">
                          Enhance platform features and user experience
                        </p>
                      </div>
                      <div className="bg-white/50 rounded-lg p-4">
                        <div className="flex items-center mb-2">
                          <svg
                            className="w-5 h-5 text-green-600 mr-2"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M5 13l4 4L19 7"
                            />
                          </svg>
                          <span className="font-medium">Match Making</span>
                        </div>
                        <p className="text-sm text-gray-600">
                          Connect you with relevant opportunities
                        </p>
                      </div>
                      <div className="bg-white/50 rounded-lg p-4">
                        <div className="flex items-center mb-2">
                          <svg
                            className="w-5 h-5 text-green-600 mr-2"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M5 13l4 4L19 7"
                            />
                          </svg>
                          <span className="font-medium">Security</span>
                        </div>
                        <p className="text-sm text-gray-600">
                          Protect against fraud and maintain platform safety
                        </p>
                      </div>
                      <div className="bg-white/50 rounded-lg p-4">
                        <div className="flex items-center mb-2">
                          <svg
                            className="w-5 h-5 text-green-600 mr-2"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M5 13l4 4L19 7"
                            />
                          </svg>
                          <span className="font-medium">Communication</span>
                        </div>
                        <p className="text-sm text-gray-600">
                          Send important updates and notifications
                        </p>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-3">
                      Your Rights
                    </h3>
                    <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg p-6">
                      <p className="leading-relaxed mb-4">
                        You have complete control over your data. You can:
                      </p>
                      <ul className="space-y-2">
                        <li className="flex items-center">
                          <svg
                            className="w-4 h-4 text-blue-600 mr-2"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M5 13l4 4L19 7"
                            />
                          </svg>
                          Access and download your personal data
                        </li>
                        <li className="flex items-center">
                          <svg
                            className="w-4 h-4 text-blue-600 mr-2"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M5 13l4 4L19 7"
                            />
                          </svg>
                          Update or correct your information
                        </li>
                        <li className="flex items-center">
                          <svg
                            className="w-4 h-4 text-blue-600 mr-2"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M5 13l4 4L19 7"
                            />
                          </svg>
                          Request data deletion
                        </li>
                        <li className="flex items-center">
                          <svg
                            className="w-4 h-4 text-blue-600 mr-2"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M5 13l4 4L19 7"
                            />
                          </svg>
                          Opt out of marketing communications
                        </li>
                      </ul>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-3">
                      Contact Us
                    </h3>
                    <p className="leading-relaxed">
                      For any questions about these terms or your privacy, reach
                      out to our team at{" "}
                      <a
                        href="mailto:legal@freelancehub.com"
                        className="text-blue-600 hover:text-blue-700 font-medium"
                      >
                        legal@freelancehub.com
                      </a>
                      . We're here to help and ensure your experience is
                      exceptional.
                    </p>
                  </div>
                </div>
              </div>
            </section>
          </div>
        </section>
      </div>
    </MainLayout>
  );
}
