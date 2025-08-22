import { useState } from "react";
import { useParams } from "react-router-dom";

export default function SubmitProposal() {
  const { jobId } = useParams();
  const [coverLetter, setCoverLetter] = useState("");
  const [proposedRate, setProposedRate] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess("");

    try {
      const payload = {
        cover_letter: coverLetter,
        proposed_rate: proposedRate,
      };
     
      console.log("Submit Proposal Payload:", payload);
      setSuccess("Proposal submitted successfully");
      setCoverLetter("");
      setProposedRate("");
    } catch {
      setError("Failed to submit proposal");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto py-10 px-4">
      <h2 className="text-2xl font-bold text-green-800 mb-6">
        Submit Proposal
      </h2>
      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-xl shadow-md p-6 flex flex-col gap-4"
      >
        <label className="flex flex-col text-gray-700">
          Cover Letter
          <textarea
            value={coverLetter}
            onChange={(e) => setCoverLetter(e.target.value)}
            className="mt-2 p-2 border rounded-md border-green-200 focus:outline-none focus:ring-2 focus:ring-green-300"
            rows={6}
            required
          />
        </label>
        <label className="flex flex-col text-gray-700">
          Proposed Rate ($)
          <input
            type="number"
            value={proposedRate}
            onChange={(e) => setProposedRate(e.target.value)}
            className="mt-2 p-2 border rounded-md border-green-200 focus:outline-none focus:ring-2 focus:ring-green-300"
          />
        </label>
        <button
          type="submit"
          disabled={loading}
          className="mt-4 px-6 py-3 bg-green-700 text-white rounded-lg hover:bg-green-800 transition"
        >
          {loading ? "Submitting..." : "Submit Proposal"}
        </button>
        {success && <p className="text-green-700 font-semibold">{success}</p>}
        {error && <p className="text-red-500 font-semibold">{error}</p>}
      </form>
    </div>
  );
}
