import { useParams } from "react-router-dom"

export default function JobDetails() {
  const { id } = useParams()

  const job = {
    id,
    title: "Build a React Landing Page",
    description: "Need a responsive React landing page for my SaaS product. Must include responsive design, reusable components, and Tailwind CSS styling. Bonus points for animations and accessibility features.",
    clientName: "John Doe",
    budget: 500,
    deadline: "2025-09-01"
  }

  return (
    <div className="max-w-3xl mx-auto py-10 px-4">
      <div className="bg-white rounded-xl shadow-md p-6 flex flex-col gap-4">
        <h2 className="text-2xl font-bold text-green-800">{job.title}</h2>
        <p className="text-gray-600">{job.description}</p>
        <p className="text-gray-500">Posted by: {job.clientName}</p>
        <p className="text-green-700 font-semibold">${job.budget}</p>
        <p className="text-gray-500">Deadline: {job.deadline}</p>
        <button className="mt-4 px-6 py-3 bg-green-700 text-white rounded-lg hover:bg-green-800 transition">
          Apply Now
        </button>
      </div>
    </div>
  )
}
