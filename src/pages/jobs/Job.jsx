
import JobForm from "./JobForm";
import MainLayout from "../../components/layout/MainLayout";

export default function Job() {
  const handleJobSubmit = (data) => {
    console.log("Job Data Ready for API:", data);
  };

    return (
      
        <MainLayout>
            <div className="min-h-screen bg-gray-50 py-10">
                <JobForm onSubmit={handleJobSubmit} />
            </div>
        </MainLayout>
    );
}
