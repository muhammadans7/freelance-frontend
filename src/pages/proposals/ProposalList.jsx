import { useState, useEffect } from "react";

export default function ProposalList() {
  const [proposals, setProposals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  

  useEffect(() => {
    const fetchProposals = async () => {
      try {
        const data = [
          {
            id: 1,
            jobTitle: "Build React Landing Page",
            coverLetter: "I have 5 years of experience in React...",
            proposedRate: 500,
            status: "pending",
          },
          {
            id: 2,
            jobTitle: "Create Django API",
            coverLetter: "Experienced in Django REST Framework...",
            proposedRate: 600,
            status: "accepted",
          },
        ];
        setProposals(data);
      } catch {
        setError("Unable to load proposals");
      } finally {
        setLoading(false);
      }
    };
    fetchProposals();
  }, []);

  if (loading)
    return (
      <div className="flex justify-center items-center h-screen text-green-700 text-lg">
        Loading proposals...
      </div>
    );

  if (error)
    return (
      <div className="flex justify-center items-center h-screen text-red-500 text-lg">
        {error}
      </div>
    );

  if (proposals.length === 0)
    return (
      <div className="flex flex-col justify-center items-center h-screen text-green-700 text-lg">
        You have not submitted any proposals yet
      </div>
    );

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-green-800 mb-6">My Proposals</h1>
      <div className="grid gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        {proposals.map((proposal) => (
          <div
            key={proposal.id}
            className="bg-white shadow-md rounded-xl p-6 border border-green-200 hover:shadow-lg transition flex flex-col gap-3"
          >
            <h2 className="text-xl font-semibold text-green-800">
              {proposal.jobTitle}
            </h2>
            <p className="text-gray-600">{proposal.coverLetter}</p>
            <p className="text-green-700 font-semibold">
              ${proposal.proposedRate}
            </p>
            <p
              className={`font-semibold ${
                proposal.status === "accepted"
                  ? "text-green-700"
                  : proposal.status === "rejected"
                  ? "text-red-500"
                  : "text-yellow-600"
              }`}
            >
              {proposal.status.toUpperCase()}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
