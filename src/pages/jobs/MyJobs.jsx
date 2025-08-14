import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function MyJobs() {

    const navigate = useNavigate();
    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchJobs = async () => {
            try {
                const data = [
                    { id: 1, title: "Example Job 1", description: "Job desc 1", postedDate: "2025-08-14" },
                    { id: 2, title: "Example Job 2", description: "Job desc 2", postedDate: "2025-08-15" },
                ];
                setJobs(data);
            } catch {
                setError("Unable to load jobs");
            } finally {
                setLoading(false);
            }
        };
        fetchJobs();
    }, []);

    const handleDelete = (id) => {
        setJobs(jobs.filter((job) => job.id !== id));
    };

    if (loading) return <div className="flex justify-center items-center h-screen text-green-700 text-lg">Loading jobs...</div>;

    if (error) return <div className="flex justify-center items-center h-screen text-red-500 text-lg">{error}</div>;

    if (jobs.length === 0) {
        return (
            <div className="flex flex-col justify-center items-center h-screen text-green-700 text-lg">
                You have not posted any job yet
            </div>
        );
    }

    return (
        <div className="max-w-6xl mx-auto px-4 py-8">
            <h1 className="text-3xl font-bold text-green-800 mb-6">My Jobs</h1>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {jobs.map((job) => (
                    <div key={job.id} className="bg-white shadow-md rounded-lg p-6 border border-green-200 hover:shadow-lg transition">
                        <h2 className="text-xl font-semibold text-green-800 mb-2">{job.title}</h2>
                        <p className="text-gray-600 mb-4">{job.description}</p>
                        <p className="text-sm text-gray-500 mb-4">Posted on {job.postedDate}</p>
                        <div className="flex justify-between items-center">
                            <button
                                onClick={() => navigate(`/jobs/update/${job.id}`)}
                                className="px-4 py-2 bg-green-700 text-white rounded-lg hover:bg-green-800 transition"
                            >
                                Edit
                            </button>
                            <button
                                onClick={() => handleDelete(job.id)}
                                className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
                            >
                                Delete
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
