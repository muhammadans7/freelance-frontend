import { Link } from "react-router-dom"

export default function GigCard({ gig, onDelete }) {
  return (
    <div className="bg-white rounded-xl shadow-md p-5 flex flex-col gap-3">
      <h3 className="text-lg font-semibold text-gray-800">{gig.title}</h3>
      <p className="text-gray-600 line-clamp-2">{gig.description}</p>
      <p className="text-green-700 font-medium">${gig.price}</p>
      <div className="flex gap-3 mt-2">
        <Link
          to={`/edit-gig/${gig.id}`}
          className="px-4 py-2 bg-green-700 text-white rounded-lg hover:bg-green-800 transition"
        >
          Edit
        </Link>
        <button
          onClick={() => onDelete(gig.id)}
          className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition"
        >
          Delete
        </button>
      </div>
    </div>
  )
}
