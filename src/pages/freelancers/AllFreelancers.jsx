import { useState } from "react"
import { Link } from "react-router-dom"

export default function AllFreelancers() {
  const [freelancers] = useState([
    {
      id: 1,
      fullName: "Alice Johnson",
      bio: "Expert frontend developer with 5 years of experience in React and Tailwind.",
      hourlyRate: 40
    },
    {
      id: 2,
      fullName: "Bob Smith",
      bio: "Backend developer specializing in Django and Node.js APIs.",
      hourlyRate: 50
    },
    {
      id: 3,
      fullName: "Clara Lee",
      bio: "Fullstack developer focusing on React, Django, and deployment solutions.",
      hourlyRate: 60
    }
  ])

  return (
    <div className="max-w-6xl mx-auto py-10 px-4">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Freelancer Marketplace</h2>
      <div className="grid md:grid-cols-3 gap-6">
        {freelancers.map((freelancer) => (
          <div
            key={freelancer.id}
            className="bg-white rounded-xl shadow-md p-5 flex flex-col gap-3"
          >
            <h3 className="text-lg font-semibold text-gray-800">{freelancer.fullName}</h3>
            <p className="text-gray-600 line-clamp-3">{freelancer.bio}</p>
            <p className="text-green-700 font-medium">${freelancer.hourlyRate}/hr</p>
            <Link
              to={`/freelancer/${freelancer.id}`}
              className="mt-auto px-4 py-2 bg-green-700 text-white rounded-lg hover:bg-green-800 transition text-center"
            >
              View Profile
            </Link>
          </div>
        ))}
      </div>
    </div>
  )
  
}
