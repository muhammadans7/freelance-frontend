import { useState } from "react"
import { Link } from "react-router-dom"

export default function AllGigs() {
  const [gigs] = useState([
    { id: 1, title: "Logo Design", description: "Professional logo for your brand", price: 50 },
    { id: 2, title: "SEO Optimization", description: "Rank your website on Google", price: 150 },
    { id: 3, title: "Fullstack Web App", description: "Complete web app using React & Django", price: 800 },
    { id: 3, title: "Fullstack Web App", description: "Complete web app using React & Django", price: 800 },
    { id: 3, title: "Fullstack Web App", description: "Complete web app using React & Django", price: 800 },
    { id: 3, title: "Fullstack Web App", description: "Complete web app using React & Django", price: 800 },
    { id: 3, title: "Fullstack Web App", description: "Complete web app using React & Django", price: 800 },
    { id: 3, title: "Fullstack Web App", description: "Complete web app using React & Django", price: 800 },
    { id: 3, title: "Fullstack Web App", description: "Complete web app using React & Django", price: 800 },
    { id: 3, title: "Fullstack Web App", description: "Complete web app using React & Django", price: 800 },
    { id: 3, title: "Fullstack Web App", description: "Complete web app using React & Django", price: 800 },
    { id: 3, title: "Fullstack Web App", description: "Complete web app using React & Django", price: 800 },
    

  ])

  const [query, setQuery] = useState("")

  const filteredGigs = gigs.filter((gig) =>
    gig.title.toLowerCase().includes(query.toLowerCase())
  )

  return (
    <div className="max-w-6xl mx-auto py-10 px-4">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800">Explore Gigs</h2>
        <input
          type="text"
          placeholder="Search gigs..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="border p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-700"
        />
      </div>

      {filteredGigs.length === 0 ? (
        <p className="text-gray-600">No gigs found</p>
      ) : (
        <div className="grid md:grid-cols-3 gap-6">
          {filteredGigs.map((gig) => (
            <div
              key={gig.id}
              className="bg-white rounded-xl shadow-md p-5 flex flex-col gap-3"
            >
              <h3 className="text-lg font-semibold text-gray-800">{gig.title}</h3>
              <p className="text-gray-600 line-clamp-2">{gig.description}</p>
              <p className="text-green-700 font-medium">${gig.price}</p>
              <Link
                to={`/gig/${gig.id}`}
                className="mt-auto px-4 py-2 bg-green-700 text-white rounded-lg hover:bg-green-800 transition text-center"
              >
                View Details
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
