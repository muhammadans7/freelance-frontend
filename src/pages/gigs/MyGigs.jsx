import { useState } from "react"
import GigCard from "../../components/gigs/GigCard"
import { Link } from "react-router-dom"

export default function MyGigs() {
  const [gigs, setGigs] = useState([
    { id: 1, title: "Web Design", description: "Modern UI/UX web design", price: 200 },
    { id: 2, title: "React Development", description: "Build full React apps", price: 500 }
  ])

  const handleDelete = (id) => {
    setGigs(gigs.filter((gig) => gig.id !== id))
  }

  return (
    <div className="max-w-5xl mx-auto py-10 px-4">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800">My Gigs</h2>
        <Link
          to="/add-gig"
          className="px-4 py-2 bg-green-700 text-white rounded-lg hover:bg-green-800 transition"
        >
          Add New Gig
        </Link>
      </div>
      {gigs.length === 0 ? (
        <p className="text-gray-600">You have not posted any gigs yet</p>
      ) : (
        <div className="grid md:grid-cols-2 gap-6">
          {gigs.map((gig) => (
            <GigCard key={gig.id} gig={gig} onDelete={handleDelete} />
          ))}
        </div>
      )}
    </div>
  )
}
