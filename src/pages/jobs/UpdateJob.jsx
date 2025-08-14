import { useState, useEffect } from "react";
import InputField from "../../components/forms/InputField";
import TextAreaField from "../../components/forms/TextAreaField";
import DateField from "../../components/forms/DateField";
import SubmitButton from "../../components/forms/SubmitButton";
import { useParams } from "react-router-dom";

export default function UpdateJob() {
    const { id } = useParams();
    const [jobData, setJobData] = useState({ title: "", description: "", budget: "", deadline: "" });
    const [loading, setLoading] = useState(true);
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchJob = async () => {
            try {
                const data = { title: "Example Job", description: "Job desc", budget: "100", deadline: "2025-08-30" };
                setJobData(data);
            } catch {
                setError("Unable to load job data");
            } finally {
                setLoading(false);
            }
        };
        fetchJob();
    }, [id]);

    const handleChange = (e) => {
        setJobData({ ...jobData, [e.target.name]: e.target.value });
    };

    const handleUpdate = (e) => {
        e.preventDefault();
        setMessage("Job updated successfully (placeholder)");
        setError("");
    };

    if (loading) return <div className="flex justify-center items-center h-screen text-green-700 text-lg">Loading job...</div>;

    if (error) return <div className="flex justify-center items-center h-screen text-red-500 text-lg">{error}</div>;

    return (
        <div className="max-w-2xl mx-auto py-10 px-4">
            <form onSubmit={handleUpdate} className="bg-white shadow-md rounded-lg p-6 flex flex-col gap-4 border border-green-200">
                <h2 className="text-2xl font-bold text-green-700 mb-4">Update Job</h2>
                {message && <div className="bg-green-100 text-green-700 p-2 rounded">{message}</div>}
                <InputField label="Title" value={jobData.title} onChange={handleChange} name="title" required />
                <TextAreaField label="Description" value={jobData.description} onChange={handleChange} name="description" required />
                <InputField label="Budget" type="number" value={jobData.budget} onChange={handleChange} name="budget" required />
                <DateField label="Deadline" value={jobData.deadline} onChange={handleChange} name="deadline" required />
                <div className="flex justify-end">
                    <SubmitButton text="Update Job" />
                </div>
            </form>
        </div>
    );
}
