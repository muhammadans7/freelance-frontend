import { useParams } from "react-router-dom"

export default function GigDetails() {
  const { id } = useParams()

  
  const gig = {
    id,
    title: "Fullstack Web App",
    description:
      "I will build a complete web application using React for frontend and Django for backend. Includes authentication, APIs, and deployment setup.",
    price: 800,
    seller: "John Doe"
  }

  return (
    <div className="max-w-3xl mx-auto py-10 px-4">
      <div className="bg-white rounded-xl shadow-md p-6 flex flex-col gap-4">
        <h2 className="text-2xl font-bold text-gray-800">{gig.title}</h2>
        <p className="text-gray-600">{gig.description}</p>
        <p className="text-green-700 text-lg font-semibold">${gig.price}</p>
        <p className="text-gray-500">Seller: {gig.seller}</p>
        <button className="mt-4 px-6 py-3 bg-green-700 text-white rounded-lg hover:bg-green-800 transition">
          Order Now
        </button>
      </div>
    </div>
  )
}
