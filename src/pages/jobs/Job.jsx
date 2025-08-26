import JobForm from "./JobForm";
import MainLayout from "../../components/layout/MainLayout";
import api from "../../utils/api";
import { toast } from "react-toastify";

export default function Job() {
  const handleJobSubmit = async (data) => {
    try {
      const response = await api.apiFetch("/api/jobs/create/", {
        method: "POST",
        body: JSON.stringify(data),
        headers: {
          "Content-Type": "application/json",
        },
      });
      if (response.message) {
        toast.success("Job posted successfully!");
      }
    } catch (error) {
      const errorMessage =
        error?.error ||
        error?.message ||
        "Failed to post job. Please try again.";
      toast.error(errorMessage);
    }
  };

  return (
    <MainLayout>
      <JobForm onSubmit={handleJobSubmit} />
    </MainLayout>
  );
}
