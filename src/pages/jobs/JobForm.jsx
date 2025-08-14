import { useState } from "react";
import { useNavigate } from "react-router-dom";
import InputField from "../../components/forms/InputField";
import TextAreaField from "../../components/forms/TextAreaField";
import DateField from "../../components/forms/DateField";
import SubmitButton from "../../components/forms/SubmitButton";

export default function JobForm({ onSubmit }) {
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [budget, setBudget] = useState("");
    const [deadline, setDeadline] = useState("");
    const [error, setError] = useState("");

    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();

      
        if (!title.trim() || title.length > 150) {
            return setError("Title is required and must be 150 characters or fewer.");
        }
        if (!description.trim() || description.length > 1024) {
            return setError("Description is required and must be 1024 characters or fewer.");
        }
        if (!budget || isNaN(budget) || parseFloat(budget) <= 0) {
            return setError("Budget must be a positive number.");
        }
        if (parseFloat(budget).toFixed(2).toString().length > 13) {
           
            return setError("Budget must have at most 10 digits before decimal and 2 after.");
        }
        if (!deadline) {
            return setError("Deadline is required.");
        }
        const today = new Date().setHours(0, 0, 0, 0);
        const deadlineDate = new Date(deadline).setHours(0, 0, 0, 0);
        if (deadlineDate < today) {
            return setError("Deadline cannot be in the past.");
        }

       
        setError("");
        onSubmit({ title, description, budget: parseFloat(budget).toFixed(2), deadline });

        navigate("/my-jobs");
        window.scrollTo({ top: 0, behavior: "smooth" });

    };

    return (
        <form
            onSubmit={handleSubmit}
            className="max-w-2xl mx-auto bg-white p-6 rounded-lg shadow-md flex flex-col gap-4"
        >
            <h2 className="text-2xl font-bold text-green-700 mb-4">Post a Job</h2>

            {error && (
                <div className="bg-red-100 text-red-700 p-2 rounded text-sm">
                    {error}
                </div>
            )}

            <InputField
                label="Title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
            />
            <TextAreaField
                label="Description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                required
            />
            <InputField
                label="Budget"
                type="number"
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
                required
            />
            <DateField
                label="Deadline"
                value={deadline}
                onChange={(e) => setDeadline(e.target.value)}
                required
            />

            <div className="flex justify-end">
                <SubmitButton text="Post Job" />
            </div>
        </form>
    );
}


