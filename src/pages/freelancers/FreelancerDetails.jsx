import { useParams } from "react-router-dom"

export default function FreelancerDetails() {
  const { id } = useParams()

  const freelancer = {
    id,
    fullName: "Alice Johnson",
    bio: "Expert frontend developer with 5 years of experience in React and Tailwind. Skilled in building responsive, modern web applications and implementing UI best practices.",
    hourlyRate: 40,
    skills: ["React", "Tailwind CSS", "JavaScript", "UI/UX"]
  }

  return (
    <div className="max-w-3xl mx-auto py-10 px-4">
      <div className="bg-white rounded-xl shadow-md p-6 flex flex-col gap-4">
        <h2 className="text-2xl font-bold text-gray-800">{freelancer.fullName}</h2>
        <p className="text-gray-600">{freelancer.bio}</p>
        <p className="text-green-700 text-lg font-semibold">${freelancer.hourlyRate}/hr</p>
        <div className="flex flex-wrap gap-2">
          {freelancer.skills.map((skill, idx) => (
            <span
              key={idx}
              className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium"
            >
              {skill}
            </span>
          ))}
        </div>
        <button className="mt-4 px-6 py-3 bg-green-700 text-white rounded-lg hover:bg-green-800 transition">
          Hire Now
        </button>
      </div>
    </div>
  )
}
