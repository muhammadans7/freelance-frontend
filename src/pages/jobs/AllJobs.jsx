import { useState, useEffect } from "react";

export default function AllJobs() {
    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchJobs = async () => {
            try {
                const data = [];
                setJobs(data);
            } catch {
                setError("Unable to load jobs");
            } finally {
                setLoading(false);
            }
        };
        fetchJobs();
    }, []);

    if (loading) return <div className="flex justify-center items-center h-screen text-green-700 text-lg">Loading jobs...</div>;

    if (error) return <div className="flex justify-center items-center h-screen text-red-500 text-lg">{error}</div>;

    if (jobs.length === 0) {
        return (
            <div className="flex flex-col justify-center items-center h-screen text-green-700 text-lg">
                No jobs available at the moment
            </div>
        );
    }

    return (
        <div className="max-w-6xl mx-auto px-4 py-8">
            <h1 className="text-3xl font-bold text-green-800 mb-6">Available Jobs</h1>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {jobs.map((job) => (
                    <div key={job.id} className="bg-white shadow-md rounded-lg p-6 border border-green-200 hover:shadow-lg transition">
                        <h2 className="text-xl font-semibold text-green-800 mb-2">{job.title}</h2>
                        <p className="text-gray-600 mb-4">{job.description}</p>
                        <p className="text-sm text-gray-500 mb-4">Posted by {job.clientName}</p>
                        <button className="px-4 py-2 bg-green-700 text-white rounded-lg hover:bg-green-800 transition">View Details</button>
                    </div>
                ))}
            </div>
        </div>
    );
}
